const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({

  averageRating: {
    type: Number,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  }
});

// Update average rating after a review is saved/removed
ProductSchema.statics.updateAverageRating = async function(productID) {
  const stats = await this.model('Review').aggregate([
    { $match: { productID: productID } },
    { $group: { _id: '$productID', averageRating: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);

  await this.findByIdAndUpdate(productID, {
    averageRating: stats[0]?.averageRating || 0,
    reviewCount: stats[0]?.count || 0
  });
};

// Call updateAverageRating after saving a review
ReviewSchema.post('save', async function() {
  await this.model('Product').updateAverageRating(this.productID);
});

// Call updateAverageRating after removing a review
ReviewSchema.post('remove', async function() {
  await this.model('Product').updateAverageRating(this.productID);
});

module.exports = mongoose.model('Product', ProductSchema);