import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';

const ProductReviews = () => {
  const { productId } = useParams();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await api.get(`/reviews?productID=${productId}`);
        setReviews(res.data.data);
      } catch (error) {
        console.error('Failed to load reviews:', error);
      }
    };
    fetchReviews();
  }, [productId]);

  return (
    <div>
      <h3>Customer Reviews</h3>
      {reviews.length > 0 ? (
        reviews.map((review) => (
          <div key={review._id}>
            <p>{'★'.repeat(review.rating)}</p>
            <p>{review.comment}</p>
            <small>By: {review.customerID.username}</small>
          </div>
        ))
      ) : (
        <p>No reviews yet</p>
      )}
    </div>
  );
};

export default ProductReviews;