const Payment = require('../models/Payment');
const Order = require('../models/Order');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Process a payment
// @route   POST /api/payments
exports.processPayment = async (req, res, next) => {
  try {
    // Verify the order exists
    const order = await Order.findById(req.body.orderID);
    if (!order) {
      return next(new ErrorResponse(`Order not found with id ${req.body.orderID}`, 404));
    }

    // Verify the order belongs to the user
    if (order.customerID.toString() !== req.user.id) {
      return next(new ErrorResponse(`Not authorized to pay for this order`, 401));
    }

    // Create payment
    const payment = await Payment.create({
      ...req.body,
      customerID: req.user.id
    });

    // Update order status
    order.status = 'paid';
    await order.save();

    res.status(201).json({ success: true, data: payment });
  } catch (err) {
    next(err);
  }
};

// @desc    Get a single payment
// @route   GET /api/payments/:id
exports.getPayment = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return next(new ErrorResponse(`Payment not found with id ${req.params.id}`, 404));
    }

    // Ensure user owns the payment or is admin
    if (payment.customerID.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse(`Not authorized to view this payment`, 401));
    }

    res.status(200).json({ success: true, data: payment });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all payments for a user
// @route   GET /api/payments/user/:userId
exports.getPaymentsByUser = async (req, res, next) => {
  try {
    // Ensure user is requesting their own payments or is admin
    if (req.params.userId !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse(`Not authorized to view these payments`, 401));
    }

    const payments = await Payment.find({ customerID: req.params.userId });
    res.status(200).json({ success: true, count: payments.length, data: payments });
  } catch (err) {
    next(err);
  }
};