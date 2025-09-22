// src/context/AuthContext.js

import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; // We need a library to decode the JWT
import authService from '../services/authService';

// Create the context
export const AuthContext = createContext();

// Create the provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect runs when the component mounts to check for an existing token
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decodedUser = jwtDecode(token);
        // Optional: Check if the token is expired
        const currentTime = Date.now() / 1000;
        if (decodedUser.exp > currentTime) {
          setUser(decodedUser);
        } else {
          // Token is expired, remove it
          localStorage.removeItem('token');
        }
      } catch (error) {
        console.error("Invalid token:", error);
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  // Login function to be called from components
  const login = async (username, password) => {
    const data = await authService.login(username, password);
    const decodedUser = jwtDecode(data.accessToken);
    setUser(decodedUser);
    return data;
  };

  // Logout function
  const logout = () => {
    authService.logout();
    setUser(null);
  };

  // The value provided to consuming components
  const value = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    loading,
  };

  // We don't render anything until we've checked for a token
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};