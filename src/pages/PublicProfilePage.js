// src/pages/PublicProfilePage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import userService from '../services/userService';
import ListingCard from '../Components/ListingCard';
import toast from 'react-hot-toast';

const PublicProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const { userId } = useParams();

  useEffect(() => {
    const fetchUserProfile = async () => {
      setLoading(true);
      try {
        const response = await userService.getUserProfileById(userId);
        setProfile(response.data);
      } catch (error) {
        toast.error("Could not fetch user profile.");
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };
    if (userId) {
        fetchUserProfile();
    }
  }, [userId]);

  if (loading) return <div className="text-center p-10 font-semibold text-gray-500">Loading profile...</div>;
  if (!profile) return <div className="text-center p-10 text-red-500 font-semibold">Could not load user profile.</div>;
  
  // Helper to format preference values for display, e.g., "EarlyBird" becomes "Early Bird"
  const formatPreference = (value) => value ? value.replace(/([A-Z])/g, ' $1').trim() : 'Not Specified';

  return (
    <div className="container mx-auto p-8">
      {/* --- USER DETAILS SECTION --- */}
      <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">{profile.fullName}</h1>
          <p className="text-lg text-gray-600">@{profile.username}</p>
        </div>
        <div className="mt-6 border-t border-gray-200 pt-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-gray-500">Bio</dt>
              <dd className="mt-1 text-lg text-gray-900 whitespace-pre-wrap">{profile.bio || 'No bio provided.'}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* --- ROOMMATE PREFERENCES SECTION --- */}
      <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-10">
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Roommate Preferences</h2>
              <Link to={`/messages/${profile.id}`} className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700">
                Message {profile.username}
              </Link>
          </div>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 border-t border-gray-200 pt-6">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">University</dt>
                <dd className="mt-1 text-lg text-gray-900">{profile.university || 'Not Specified'}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Cleanliness</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile.cleanliness)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Social Habits</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile.socialHabits)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Sleep Schedule</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile.sleepSchedule)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Diet</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile.diet)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Smoking</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile.smoking)}</dd>
              </div>
          </dl>
      </div>

      {/* --- USER'S LISTINGS SECTION --- */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">{profile.username}'s Listings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {profile.listings && profile.listings.length > 0 ? (
            profile.listings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))
          ) : (
            <div className="col-span-full bg-white rounded-lg shadow-xl p-8 text-center">
              <p className="text-gray-500">{profile.username} hasn't created any listings yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublicProfilePage;

