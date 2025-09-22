// src/services/userService.js
import api from './api';

const getMyProfile = () => {
  return api.get('/users/me');
};

const updateUserProfile = (profileData) => {
  return api.put('/users/me', profileData);
};

// --- NEW FUNCTION TO GET PUBLIC PROFILE ---
const getUserById = (userId) => {
  return api.get(`/users/${userId}`);
};

const userService = {
  getMyProfile,
  updateUserProfile,
  getUserById, // Add the new function
};

export default userService;
