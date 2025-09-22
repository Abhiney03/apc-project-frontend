// src/pages/ListingDetailPage.js
import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import listingsService from '../services/ListingService';
import reviewService from '../services/reviewService';
import savedListingsService from '../services/savedListingService';
import ReviewForm from '../Components/ReviewForm';
import { AuthContext } from '../context/AuthContext';

const ListingDetailPage = () => {
  const [listing, setListing] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  // Safely get the current user's ID from the decoded token in the context.
  const currentUserId = user ? user.id : null;

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const listingRes = await listingsService.getListingById(id);
        setListing(listingRes.data);

        if (listingRes.data.user) {
          // Fetch reviews for the listing owner
          const reviewsRes = await reviewService.getReviewsForUser(listingRes.data.user.id);
          setReviews(reviewsRes.data);
          
          // If a user is logged in, check if they have saved this listing
          if (currentUserId) {
            const statusRes = await savedListingsService.getSaveStatus(id);
            setIsSaved(statusRes.data);
          }
        }
      } catch (err) {
        toast.error("Could not fetch listing details.");
        setListing(null); // Clear listing on error to show "not found" message
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id, currentUserId]); // Rerun effect if the listing ID or logged-in user changes

  // Toggles the saved status of the listing
  const handleSaveToggle = async () => {
    try {
      if (isSaved) {
        await savedListingsService.unsaveListing(id);
        toast.success('Listing removed from saved!');
        setIsSaved(false);
      } else {
        await savedListingsService.saveListing(id);
        toast.success('Listing saved!');
        setIsSaved(true);
      }
    } catch (error) {
      toast.error('Could not update saved status.');
    }
  };

  // Adds a new review to the top of the list in the UI
  const handleNewReview = (newReview) => {
    setReviews([newReview, ...reviews]);
  };
  
  // Navigates to the conversation page with the owner
  const handleMessageOwner = () => {
    if (listing && listing.user) {
      navigate(`/messages/${listing.user.id}`);
    }
  };

  if (loading) return <div className="text-center p-10 font-semibold text-gray-500">Loading details...</div>;
  if (!listing) return <div className="text-center p-10 text-red-500 font-semibold">Listing not found or failed to load.</div>;

  return (
    <div className="container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* --- SIMPLIFIED SINGLE IMAGE DISPLAY --- */}
          <div className="h-96 w-full bg-gray-200">
            {listing.imageUrl ? (
              <img 
                src={listing.imageUrl} 
                alt={listing.title} 
                className="w-full h-full object-cover" 
              />
            ) : (
              <div className="h-96 flex items-center justify-center">
                <span className="text-gray-500">No Image Available</span>
              </div>
            )}
          </div>
          
          <div className="p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{listing.title}</h1>
            <p className="mt-2 text-lg text-gray-600">{listing.address}, {listing.city}</p>
            <p className="mt-4 text-4xl font-bold text-indigo-600">₹{listing.rent}/month</p>
            <div className="mt-6 border-t pt-6">
              <h2 className="text-2xl font-semibold text-gray-800">Description</h2>
              <p className="mt-2 text-gray-700 leading-relaxed whitespace-pre-wrap">{listing.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-8">
        <div className="bg-white rounded-lg shadow-xl p-6">
          <h2 className="text-2xl font-semibold text-gray-800">Owner Details</h2>
          <div className="mt-4 space-y-2 text-gray-700">
             <p>
                Posted by:
                <Link to={`/users/${listing.user.id}`} className="font-bold text-indigo-600 hover:underline ml-1">
                  {listing.user.username}
                </Link>
             </p>
             <p>Available from: <strong>{new Date(listing.availableDate).toLocaleDateString()}</strong></p>
          </div>
          <div className="mt-6 space-y-4">
             {/* This block is correctly hidden if you are the owner */}
             {currentUserId !== listing.user.id && (
                <>
                  <button onClick={handleMessageOwner} className="w-full py-3 px-4 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors shadow-md">Message Owner</button>
                  <button onClick={handleSaveToggle} className={`w-full py-3 px-4 font-semibold rounded-md transition-colors ${isSaved ? 'bg-green-100 text-green-800 hover:bg-green-200' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>
                    {isSaved ? '✓ Saved' : 'Save Listing'}
                  </button>
                </>
             )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-xl">
          {/* The review form is correctly hidden if you are the owner */}
          {currentUserId !== listing.user.id && (
             <ReviewForm reviewedUserId={listing.user.id} onReviewSubmit={handleNewReview} />
          )}
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-4">Reviews for {listing.user.username}</h3>
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
              {reviews.length > 0 ? reviews.map(review => (
                <div key={review.id} className="border-b pb-2">
                  <p><strong>{review.reviewer.username}</strong> rated {review.rating}/5</p>
                  <p className="text-gray-600 italic">"{review.comment}"</p>
                </div>
              )) : <p className="text-gray-500">No reviews yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailPage;