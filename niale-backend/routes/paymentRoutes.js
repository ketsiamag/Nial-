const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  processPayment,
  getPayment,
  getPaymentsByUser
} = require('../controllers/paymentController');

router.route('/')
  .post(protect, processPayment);

router.route('/:id')
  .get(protect, getPayment);

router.route('/user/:userId')
  .get(protect, getPaymentsByUser);

module.exports = router;