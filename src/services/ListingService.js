import api from './api';

const getAllListings = (city = '') => api.get('/listings', { params: city ? { city } : {} });
const getListingById = (id) => api.get(`/listings/${id}`);
const createListing = (data) => api.post('/listings', data);
const saveListing = (listingId) => api.post(`/saved-listings/${listingId}`);
const getSavedListings = () => api.get('/saved-listings');
const deleteListing = (id) => api.delete(`/listings/${id}`);

// --- NEW FUNCTION FOR IMAGE UPLOAD ---
const uploadListingImages = (listingId, files) => {
  const formData = new FormData();
  // Loop through all selected files and append them to the FormData
  for (let i = 0; i < files.length; i++) {
    formData.append('images', files[i]);
  }
  // Send the request with the correct content type for files
  return api.post(`/listings/${listingId}/images`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

const listingsService = {
  getAllListings,
  getListingById,
  createListing,
  saveListing,
  getSavedListings,
  deleteListing,
  uploadListingImages, // Add the new function to the export
};

export default listingsService;