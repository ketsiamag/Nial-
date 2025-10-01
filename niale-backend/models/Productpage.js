import React from 'react';
import ReviewForm from '../components/reviews/ReviewForm';
import ProductReviews from '../components/reviews/ProductReviews';

const ProductPage = () => {
  return (
    <div className="product-page">
      {/* Product details here */}
      <ReviewForm />
      <ProductReviews />
    </div>
  );
};

export default ProductPage;