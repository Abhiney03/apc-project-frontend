// src/components/ListingCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const ListingCard = ({ listing }) => {
  return (
    <Link 
      to={`/listings/${listing.id}`} 
      className="block overflow-hidden bg-white rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl group"
    >
      <div className="w-full h-48 bg-gray-200">
        {listing.imageUrl ? (
          <img 
            src={listing.imageUrl} 
            alt={listing.title} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-500">No Image</span>
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 truncate">{listing.title}</h3>
        <p className="mt-2 text-gray-600 truncate">{listing.address}, {listing.city}</p>
        <p className="mt-4 text-2xl font-bold text-indigo-600">₹{listing.rent}/month</p>
        <div className="mt-4 text-sm text-gray-500">
          <p>Posted by: {listing.user?.username || 'Unknown'}</p>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;

