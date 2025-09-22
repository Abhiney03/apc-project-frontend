// src/services/authService.js

import api from './api';

// Function to handle user login
const login = async (username, password) => {
  try {
    const response = await api.post('/auth/signin', {
      username,
      password,
    });
    // If login is successful, store the token in localStorage
    if (response.data.accessToken) {
      localStorage.setItem('token', response.data.accessToken);
    }
    return response.data;
  } catch (error) {
    // Handle or throw the error to be caught by the component
    throw error;
  }
};

// Function to handle user signup
const signup = (username, email, password, fullName) => {
  return api.post('/auth/signup', {
    username,
    email,
    password,
    fullName,
  });
};

// Function to handle user logout
const logout = () => {
  // Simply remove the token from localStorage
  localStorage.removeItem('token');
};

// Export the functions to be used in components
const authService = {
  login,
  signup,
  logout,
};

export default authService;
