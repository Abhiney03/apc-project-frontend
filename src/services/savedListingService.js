// src/services/savedListingsService.js
import api from './api';

const getSavedListings = () => {
    return api.get('/saved-listings');
};

const saveListing = (listingId) => {
    return api.post(`/saved-listings/${listingId}`);
};

const unsaveListing = (listingId) => {
    return api.delete(`/saved-listings/${listingId}`);
};

const getSaveStatus = (listingId) => {
    return api.get(`/saved-listings/status/${listingId}`);
}

const savedListingsService = {
    getSavedListings,
    saveListing,
    unsaveListing,
    getSaveStatus
};

export default savedListingsService;
