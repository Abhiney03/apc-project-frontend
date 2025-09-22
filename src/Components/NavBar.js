// src/components/Navbar.js
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-700">
            RoomieFinder
          </Link>
          <div className="flex items-center space-x-6">
            {isAuthenticated ? (
              <>
                <Link to="/matches" className="text-gray-600 hover:text-indigo-600 font-semibold">Find a Roomie</Link>
                <Link to="/listings" className="text-gray-600 hover:text-indigo-600">All Listings</Link>
                <Link to="/create-listing" className="text-gray-600 hover:text-indigo-600">Create Listing</Link>
                <Link to="/messages" className="text-gray-600 hover:text-indigo-600">Messages</Link>
                <Link to="/profile" className="text-gray-600 hover:text-indigo-600 font-medium">My Profile</Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 font-semibold text-white bg-red-500 rounded-md shadow-sm hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 font-semibold text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

