// src/pages/SavedListingsPage.js
import React, { useState, useEffect } from 'react';
import savedListingsService from '../services/savedListingService';
import ListingCard from '../Components/ListingCard';
import toast from 'react-hot-toast';

const SavedListingsPage = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedListings = async () => {
      try {
        const res = await savedListingsService.getSavedListings();
        setListings(res.data);
      } catch (error) {
        toast.error('Failed to fetch saved listings.');
      } finally {
        setLoading(false);
      }
    };
    fetchSavedListings();
  }, []);

  if (loading) {
    return <div className="text-center p-10">Loading saved listings...</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">My Saved Listings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {listings.length > 0 ? (
          listings.map(listing => <ListingCard key={listing.id} listing={listing} />)
        ) : (
          <p className="col-span-full text-center text-gray-500">You haven't saved any listings yet.</p>
        )}
      </div>
    </div>
  );
};

export default SavedListingsPage;
