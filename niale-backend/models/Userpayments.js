import React, { useState, useEffect } from 'react';
import { getFirestore, collection, query, where, onSnapshot } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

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
      const paymentList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPayments(paymentList);
    });

    return () => unsubscribe();
  }, [db]);

  return (
    <div>
      <h3>Your Payments</h3>
      {payments.map((payment) => (
        <div key={payment.id}>
          <p>
            ${payment.amount} - {payment.paymentStatus} ({payment.paymentMethod})
          </p>
        </div>
      ))}
    </div>
  );
};

export default UserPayments;
