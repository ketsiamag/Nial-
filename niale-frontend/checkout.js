// checkout.js
import { db } from './firebase-config.js';

// Mock cart data
const mockCart = [
  { id: "prod1", name: "Hand-Carved Wooden Chair", artisan: "Dialungana Kiangu", price: 15000, quantity: 1 },
  { id: "prod2", name: "Clay Water Pot", artisan: "Wanjiru Mwangi", price: 3500, quantity: 2 }
];

const cartItemsEl = document.getElementById('cart-items');
const totalAmountEl = document.getElementById('total-amount');
const placeOrderBtn = document.getElementById('place-order-btn');
const paymentSection = document.getElementById('payment-section');
const payBtn = document.getElementById('pay-btn');
const paymentMethodEl = document.getElementById('payment-method');

// Payment progress
const paymentStatusEl = document.createElement('div');
paymentStatusEl.id = 'payment-status';
paymentStatusEl.style.display = 'none';
paymentStatusEl.innerHTML = `
  <div id="status-text" style="font-weight:600;"></div>
  <div id="status-timeline" style="display:flex; gap:10px; margin-top:10px;"></div>
`;
paymentSection.appendChild(paymentStatusEl);

let cart = [];
let totalAmount = 0;

// Render cart
function renderCart(items) {
  cartItemsEl.innerHTML = '';
  totalAmount = 0;
  items.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `<span><i class="fas fa-box-open"></i> ${item.name} x ${item.quantity}</span><span><i class="fas fa-user"></i> ${item.artisan} &nbsp; <i class="fas fa-money-bill-wave"></i> KSh ${item.price.toLocaleString()}</span>`;
    cartItemsEl.appendChild(div);
    totalAmount += item.price * item.quantity;
  });
  totalAmountEl.textContent = `Total: KSh ${totalAmount.toLocaleString()}`;
}

// Load cart
async function loadCart() {
  try {
    const snapshot = await db.collection('cart').get();
    cart = snapshot.empty ? mockCart : snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.warn('Firebase fetch failed, using mock cart', err);
    cart = mockCart;
  }
  renderCart(cart);
}

// Place order: show payment section
placeOrderBtn.addEventListener('click', () => {
  if (cart.length === 0) return alert('Cart is empty!');
  paymentSection.style.display = 'block';
  placeOrderBtn.disabled = true;
  paymentStatusEl.style.display = 'block';
});

// Show timeline steps
function updateTimeline(step) {
  const steps = ['Pending', 'Processing', 'Completed'];
  const timelineEl = document.getElementById('status-timeline');
  timelineEl.innerHTML = '';
  steps.forEach((s, i) => {
    const circle = document.createElement('div');
    circle.innerHTML = `<i class="fas ${i === 0 ? 'fa-hourglass-half' : i === 1 ? 'fa-cogs' : 'fa-check'}"></i> ${s}`;
    circle.style.padding = '6px 12px';
    circle.style.borderRadius = '12px';
    circle.style.border = '1px solid #ccc';
    circle.style.background = i <= step ? '#2a9d8f' : '#f5f5f5';
    circle.style.color = i <= step ? '#fff' : '#333';
    circle.style.fontWeight = i <= step ? '600' : '400';
    timelineEl.appendChild(circle);
  });
}

// Mock mobile payment
async function processMobilePayment(method) {
  const phone = prompt(`Enter your phone number for ${method === 'mpesa' ? 'M-Pesa' : 'Airtel Money'}:`);
  if (!phone) {
    document.getElementById('status-text').innerHTML = '<i class="fas fa-times-circle"></i> Payment cancelled.';
    updateTimeline(0);
    return { status: 'failed' };
  }

  document.getElementById('status-text').innerHTML = '<i class="fas fa-hourglass-half loader"></i> Payment pending...';
  updateTimeline(0);
  await new Promise(res => setTimeout(res, 1000));

  document.getElementById('status-text').innerHTML = '<i class="fas fa-cogs loader"></i> Processing payment...';
  updateTimeline(1);
  await new Promise(res => setTimeout(res, 2000));

  const success = Math.random() > 0.1; // 90% success
  if (success) {
    document.getElementById('status-text').innerHTML = `<i class="fas fa-check-circle"></i> ${method === 'mpesa' ? 'M-Pesa' : 'Airtel Money'} payment successful!`;
    updateTimeline(2);
    return { status: 'paid', transactionId: `${method.toUpperCase()}-${Date.now()}` };
  } else {
    document.getElementById('status-text').innerHTML = `<i class="fas fa-times-circle"></i> ${method === 'mpesa' ? 'M-Pesa' : 'Airtel Money'} payment failed.`;
    updateTimeline(0);
    return { status: 'failed' };
  }
}

// Pay button
payBtn.addEventListener('click', async () => {
  const method = paymentMethodEl.value;
  if (!method) return alert('Select a payment method!');

  let paymentResult = { status: 'pending', transactionId: '' };

  if (method === 'mpesa' || method === 'airtel_money') {
    paymentResult = await processMobilePayment(method);
    if (paymentResult.status === 'failed') return;
  } else {
    document.getElementById('status-text').innerHTML = `<i class="fas fa-cogs loader"></i> Processing ${method} payment...`;
    updateTimeline(1);
    await new Promise(res => setTimeout(res, 2000));
    document.getElementById('status-text').innerHTML = `<i class="fas fa-check-circle"></i> ${method} payment successful!`;
    updateTimeline(2);
    paymentResult = { status: 'paid', transactionId: `${method.toUpperCase()}-${Date.now()}` };
  }

  // Save order
  const order = {
    items: cart,
    total: totalAmount,
    method,
    status: paymentResult.status,
    transactionId: paymentResult.transactionId,
    createdAt: new Date()
  };

  try {
    await db.collection('orders').add(order);
  } catch (err) {
    console.warn('Firebase order creation failed, using mock save', err);
  }

  // Reset cart
  cart = [];
  renderCart(cart);
  placeOrderBtn.disabled = false;

  // Show thank you message and redirect
  document.dispatchEvent(new CustomEvent('paymentSuccess'));
});

document.addEventListener('DOMContentLoaded', loadCart);
