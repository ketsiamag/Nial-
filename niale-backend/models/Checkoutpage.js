import React from 'react';
import PaymentForm from '../components/payments/PaymentForm';

const CheckoutPage = () => {
  // In a real app, get this data from state/API
  const order = { _id: 'order123', total: 99.99 };

  return (
    <div>
      <h2>Checkout</h2>
      <PaymentForm orderId={order._id} amount={order.total} />
    </div>
  );
};

export default CheckoutPage;