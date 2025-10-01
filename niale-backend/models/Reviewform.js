import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';

const ReviewForm = () => {
  const { productId } = useParams();
  const [review, setReview] = useState({ rating: 5, comment: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reviews', { productID: productId, ...review });
      alert('Review submitted!');
      setReview({ rating: 5, comment: '' }); // Reset form
    } catch (error) {
      alert(error.response?.data?.error || 'Submission failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <select 
        value={review.rating}
        onChange={(e) => setReview({...review, rating: e.target.value})}
      >
        {[1, 2, 3, 4, 5].map((num) => (
          <option key={num} value={num}>{num} ★</option>
        ))}
      </select>
      <textarea
        value={review.comment}
        onChange={(e) => setReview({...review, comment: e.target.value})}
        placeholder="Your review..."
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default ReviewForm;