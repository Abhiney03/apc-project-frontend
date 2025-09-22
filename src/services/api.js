// src/services/api.js

import axios from 'axios';

// The base URL for your Spring Boot backend
const API_URL = 'http://localhost:8080/api';

// Create an Axios instance with the base URL
const api = axios.create({
  baseURL: API_URL,
});

// IMPORTANT: Interceptor to add the JWT token to every request if it exists
// This is crucial for accessing protected backend endpoints.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Prepend 'Bearer ' to the token as is standard
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
