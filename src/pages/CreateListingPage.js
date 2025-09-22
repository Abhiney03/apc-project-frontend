import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import listingsService from '../services/ListingService';
import toast from 'react-hot-toast';

const CreateListingPage = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        address: '',
        city: '',
        rent: '',
        availableDate: '',
        imageUrl: '' 
    });
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Prepare the listing data, ensuring rent is a number
        const listingData = {
            ...formData,
            rent: parseFloat(formData.rent)
        };

        const creationPromise = listingsService.createListing(listingData);

        toast.promise(creationPromise, {
            loading: 'Creating listing...',
            success: (res) => {
                // On success, navigate to the detail page of the newly created listing
                navigate(`/listings/${res.data.id}`);
                return <b>Listing created successfully!</b>;
            },
            error: <b>Could not create listing. Please check all details.</b>,
        });
    };

    return (
        <div className="container mx-auto p-8">
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create a New Listing</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                        <input id="title" name="title" type="text" required value={formData.title} onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., Cozy Room in Central Delhi" />
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea id="description" name="description" required value={formData.description} onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm h-28 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Describe the room and amenities..."></textarea>
                    </div>
                    <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700">Street Address</label>
                        <input id="address" name="address" type="text" required value={formData.address} onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., 123, Main Street" />
                    </div>
                     <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                        <input id="city" name="city" type="text" required value={formData.city} onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., Mumbai" />
                    </div>
                     <div>
                        <label htmlFor="rent" className="block text-sm font-medium text-gray-700">Monthly Rent (₹)</label>
                        <input id="rent" name="rent" type="number" required value={formData.rent} onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., 15000" />
                    </div>
                     <div>
                        <label htmlFor="availableDate" className="block text-sm font-medium text-gray-700">Available From</label>
                        <input id="availableDate" name="availableDate" type="date" required value={formData.availableDate} onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">Image URL</label>
                        <input
                            id="imageUrl"
                            name="imageUrl"
                            type="text"
                            required
                            value={formData.imageUrl}
                            onChange={handleInputChange}
                            placeholder="https://example.com/image.jpg"
                            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>

                    <button type="submit" className="w-full py-3 px-4 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        Create Listing
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateListingPage;
