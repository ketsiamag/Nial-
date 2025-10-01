import React, { useState } from 'react';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const PaymentForm = ({ orderId, amount }) => {
  const [method, setMethod] = useState('mobile_money');
  const [isProcessing, setIsProcessing] = useState(false);
  const db = getFirestore();
  const auth = getAuth();

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('You must be logged in to make a payment');

      await addDoc(collection(db, "payments"), {
        orderID: orderId,
        userID: user.uid,
        date: serverTimestamp(),
        paymentStatus: "pending",   // default
        amount,
        paymentMethod: method,
        transactionID: `txn_${Date.now()}_${Math.floor(Math.random() * 1000)}`
      });

      alert('Payment submitted! (still pending until processed)');
    } catch (error) {
      alert(error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div>
      <h3>Pay ${amount.toFixed(2)}</h3>
      <select value={method} onChange={(e) => setMethod(e.target.value)}>
        <option value="mobile_money">Mobile Money</option>
        <option value="card">Credit Card</option>
        <option value="bank_transfer">Bank Transfer</option>
      </select>
      <button onClick={handlePayment} disabled={isProcessing}>
        {isProcessing ? 'Processing...' : 'Pay Now'}
      </button>
    </div>
  );
};

export default PaymentForm;
