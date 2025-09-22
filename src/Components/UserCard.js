// src/components/UserCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const UserCard = ({ match }) => {
  const { user, score } = match;

  // Determine the color of the score badge based on the score
  const getScoreColor = (score) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-gray-400';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-800">{user.username}</h3>
          <span className={`px-3 py-1 text-sm font-semibold text-white rounded-full ${getScoreColor(score)}`}>
            {score}% Match
          </span>
        </div>
        <p className="text-gray-600 mt-1">{user.fullName}</p>
        <p className="text-sm text-gray-500 mt-2">University: {user.university || 'Not specified'}</p>
        <div className="mt-4 border-t pt-4">
          <p className="text-gray-700 italic h-12 truncate">{user.bio || 'No bio provided.'}</p>
        </div>
        {/* --- THIS IS THE NEW BUTTONS SECTION --- */}
        <div className="mt-4 grid grid-cols-2 gap-x-4">
          <Link
            to={`/users/${user.id}`}
            className="w-full text-center py-2 px-4 bg-indigo-100 text-indigo-700 font-semibold rounded-md hover:bg-indigo-200 transition-colors"
          >
            View Profile
          </Link>
          <Link
            to={`/messages/${user.id}`}
            className="w-full text-center py-2 px-4 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors"
          >
            Message
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
