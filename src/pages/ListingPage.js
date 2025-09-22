// src/pages/ListingsPage.js

import React, { useState, useEffect } from 'react';
import listingsService from '../services/ListingService';
import ListingCard from '../Components/ListingCard';
import { motion } from 'framer-motion'; // Import motion

// A component for the loading state
const SkeletonCard = () => (
  <div className="bg-white rounded-lg shadow-md p-4 animate-pulse">
    <div className="w-full h-48 bg-gray-200 rounded-md"></div>
    <div className="mt-4">
      <div className="w-3/4 h-6 bg-gray-200 rounded"></div>
      <div className="w-1/2 h-4 mt-2 bg-gray-200 rounded"></div>
      <div className="w-1/4 h-8 mt-4 bg-gray-200 rounded"></div>
    </div>
  </div>
);

const ListingsPage = () => {
  const [listings, setListings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async (city = '') => {
    setLoading(true);
    setError('');
    try {
      const response = await listingsService.getAllListings(city);
      setListings(response.data);
    } catch (err) {
      setError('Failed to fetch listings. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchListings(searchTerm);
  };

  return (
    <div className="container p-8 mx-auto">
      <h1 className="mb-8 text-4xl font-bold text-center text-gray-800">Available Listings</h1>
      <form onSubmit={handleSearch} className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Search by city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-lg px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button type="submit" className="px-6 py-2 font-bold text-white bg-indigo-600 rounded-r-md hover:bg-indigo-700">
          Search
        </button>
      </form>

      {error && <p className="text-center text-red-500">{error}</p>}
      
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          // Show 6 skeleton cards while loading
          Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
        ) : listings.length > 0 ? (
          listings.map((listing, index) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ListingCard listing={listing} />
            </motion.div>
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">No listings found.</p>
        )}
      </div>
    </div>
  );
};

export default ListingsPage;
