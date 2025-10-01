const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  customerID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Links to your User model
    required: [true, 'Customer ID is required']
  },
  productID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product', // Links to your Product model
    required: [true, 'Product ID is required']
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    maxlength: 500
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent duplicate reviews from same user for same product
ReviewSchema.index({ customerID: 1, productID: 1 }, { unique: true });

module.exports = mongoose.model('Review', ReviewSchema);