import React, { useState } from 'react';
import toast from 'react-hot-toast';
import reviewService from '../services/reviewService';

const ReviewForm = ({ reviewedUserId, onReviewSubmit }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const reviewPromise = reviewService.postReview(reviewedUserId, rating, comment);
    toast.promise(reviewPromise, {
      loading: 'Submitting review...',
      success: (newReview) => {
        onReviewSubmit(newReview.data); // Update parent state instantly
        setComment('');
        setRating(5);
        return <b>Review submitted!</b>;
      },
      error: <b>Could not submit review.</b>,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-gray-50 rounded-lg">
      <h3 className="text-xl font-semibold">Leave a Review</h3>
      <div>
        <label className="block text-sm font-medium text-gray-700">Rating</label>
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
          {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} Stars</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Comment</label>
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} required rows="3" className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm" placeholder="Share your experience..."></textarea>
      </div>
      <button type="submit" className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors">Submit Review</button>
    </form>
  );
};

export default ReviewForm;
