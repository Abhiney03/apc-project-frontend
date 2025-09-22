// src/pages/ProfilePage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import userService from '../services/userService';
import listingsService from '../services/ListingService';
import ListingCard from '../Components/ListingCard'; // Corrected path
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // State for the edit form
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', bio: '' });

  const fetchProfileData = async () => {
    setLoading(true);
    try {
      const response = await userService.getMyProfile();
      setProfile(response.data);
      setFormData({
        fullName: response.data.fullName || '',
        bio: response.data.bio || '',
      });
    } catch (err) {
      setError('Failed to fetch profile data.');
      toast.error('Failed to fetch profile data.');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchProfileData();
  }, []);

  const handleDeleteListing = (listingId) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      const deletePromise = listingsService.deleteListing(listingId);
      toast.promise(deletePromise, {
        loading: 'Deleting...',
        success: () => {
          fetchProfileData(); // Refreshes the list of listings
          return <b>Listing deleted!</b>;
        },
        error: <b>Could not delete listing.</b>,
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileSave = async () => {
    const savePromise = userService.updateUserProfile(formData);
    toast.promise(savePromise, {
      loading: 'Saving profile...',
      success: () => {
        fetchProfileData(); // Refresh profile data
        setIsEditing(false); // Close edit mode
        return <b>Profile updated!</b>;
      },
      error: <b>Could not save profile.</b>,
    });
  };

  if (loading) return <div className="text-center mt-10">Loading profile...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  // Helper to format preference values for display
  const formatPreference = (value) => value ? value.replace(/([A-Z])/g, ' $1').trim() : 'Not Set';

  return (
    <div className="container mx-auto p-8">
      {/* --- PERSONAL INFORMATION SECTION --- */}
      <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">My Profile</h1>
            <p className="text-lg text-gray-600">Manage your personal information and preferences.</p>
          </div>
          {!isEditing && (
            <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold rounded-md hover:bg-indigo-200 transition-colors">
              Edit Profile Info
            </button>
          )}
        </div>
        <div className="border-t border-gray-200 pt-6">
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input 
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="4"
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                ></textarea>
              </div>
              <div className="flex gap-x-4">
                <button onClick={handleProfileSave} className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 shadow-sm">Save Changes</button>
                <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300">Cancel</button>
              </div>
            </div>
          ) : (
            <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                <dd className="mt-1 text-lg text-gray-900">{profile?.fullName || 'Not set'}</dd>
              </div>
               <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Username</dt>
                <dd className="mt-1 text-lg text-gray-900">{profile?.username}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Email</dt>
                <dd className="mt-1 text-lg text-gray-900">{profile?.email}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-sm font-medium text-gray-500">Bio</dt>
                <dd className="mt-1 text-lg text-gray-900 whitespace-pre-wrap">{profile?.bio || 'You have not set a bio yet.'}</dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      {/* --- ROOMMATE PREFERENCES SECTION --- */}
      <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-10">
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">My Roommate Preferences</h2>
              <Link to="/preferences" className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700">
                Update Preferences
              </Link>
          </div>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 border-t border-gray-200 pt-6">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">University</dt>
                <dd className="mt-1 text-lg text-gray-900">{profile?.university || 'Not Set'}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Cleanliness</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile?.cleanliness)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Social Habits</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile?.socialHabits)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Sleep Schedule</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile?.sleepSchedule)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Diet</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile?.diet)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Smoking</dt>
                <dd className="mt-1 text-lg text-gray-900">{formatPreference(profile?.smoking)}</dd>
              </div>
          </dl>
      </div>

      {/* --- MY LISTINGS SECTION --- */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">My Listings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {profile?.listings && profile.listings.length > 0 ? (
            profile.listings.map(listing => (
              <div key={listing.id} className="relative group">
                <ListingCard listing={listing} />
                <button 
                  onClick={() => handleDeleteListing(listing.id)}
                  className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-600"
                  aria-label="Delete listing"
                >
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-white rounded-lg shadow-xl p-8 text-center">
                <p className="text-gray-500">You haven't created any listings yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
