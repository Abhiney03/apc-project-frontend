import api from './api';

const getReviewsForUser = (userId) => {
  return api.get(`/reviews/user/${userId}`);
};

const postReview = (reviewedUserId, rating, comment) => {
  return api.post(`/reviews/user/${reviewedUserId}`, { rating, comment });
};

const reviewService = {
  getReviewsForUser,
  postReview,
};

export default reviewService;