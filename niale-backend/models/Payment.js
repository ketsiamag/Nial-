// payment.js
import React, { useState, useEffect } from "react";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 🔹 Payment Form Component
const PaymentForm = ({ orderId, amount }) => {
  const [method, setMethod] = useState("mobile_money");
  const [isProcessing, setIsProcessing] = useState(false);
  const db = getFirestore();
  const auth = getAuth();

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error("You must be logged in to make a payment");

      await addDoc(collection(db, "payments"), {
        orderID: orderId,
        userID: user.uid,
        date: serverTimestamp(),
        paymentStatus: "pending", // default state
        amount,
        paymentMethod: method,
        transactionID: `txn_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      });

      alert("Payment submitted! (still pending until processed)");
    } catch (error) {
      alert(error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="payment-form">
      <h3>Pay ${amount.toFixed(2)}</h3>
      <select
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        className="method-select"
      >
        <option value="mobile_money">Mobile Money</option>
        <option value="card">Credit Card</option>
        <option value="bank_transfer">Bank Transfer</option>
      </select>
      <button onClick={handlePayment} disabled={isProcessing}>
        {isProcessing ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

// 🔹 User Payments History Component (Live Updates)
const UserPayments = () => {
  const [payments, setPayments] = useState([]);
  const db = getFirestore();
  const auth = getAuth();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "payments"),
      where("userID", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const paymentList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPayments(paymentList);
    });

    return () => unsubscribe();
  }, [db]);

  return (
    <div className="payment-history">
      <h3>Your Payments</h3>
      {payments.length === 0 ? (
        <p>No payments yet.</p>
      ) : (
        payments.map((payment) => (
          <div key={payment.id} className="payment-item">
            <p>
              <strong>${payment.amount}</strong> -{" "}
              {payment.paymentStatus.toUpperCase()} (
              {payment.paymentMethod.replace("_", " ")})
            </p>
            <small>
              Transaction ID: {payment.transactionID || "N/A"}
            </small>
          </div>
        ))
      )}
    </div>
  );
};

// 🔹 Export Components
export { PaymentForm, UserPayments };
