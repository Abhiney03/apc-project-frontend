// src/pages/HomePage.js

import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="relative text-center bg-white shadow-xl rounded-lg container mx-auto my-10 p-8 py-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-indigo-50 via-transparent to-indigo-50 opacity-50 transform -skew-y-6"></div>
        <div className="relative z-10">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                Find Your Perfect <span className="text-indigo-600">Roomie</span> Today
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
                Say goodbye to endless searching. Our platform makes it simple to discover compatible roommates and your ideal living space.
            </p>
            <div className="mt-10 flex justify-center gap-x-6">
                <Link
                    to="/listings"
                    className="px-8 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 transform hover:scale-105 transition-transform duration-300"
                >
                    Browse Listings
                </Link>
                <Link
                    to="/create-listing"
                    className="px-8 py-3 text-lg font-semibold text-indigo-700 bg-indigo-100 rounded-lg shadow-md hover:bg-indigo-200 transform hover:scale-105 transition-transform duration-300"
                >
                    List a Room
                </Link>
            </div>
        </div>
    </div>
  );
};

export default HomePage;
