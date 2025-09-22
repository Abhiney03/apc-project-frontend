// src/pages/MatchesPage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import matchService from '../services/MatchService';
import UserCard from '../Components/UserCard';
import toast from 'react-hot-toast';

const MatchesPage = () => {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const res = await matchService.getMatches();
                setMatches(res.data);
            } catch (error) {
                toast.error("Could not fetch your matches.");
            } finally {
                setLoading(false);
            }
        };
        fetchMatches();
    }, []);

    if (loading) {
        return <div className="text-center p-10 font-semibold text-gray-500">Finding your perfect roomies...</div>;
    }

    return (
        <div className="container mx-auto p-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-gray-800">Your Top Matches</h1>
                {/* --- THIS IS THE NEW BUTTON --- */}
                {/* It provides a clear call-to-action for users to set their preferences. */}
                <Link 
                    to="/preferences" 
                    className="mt-4 md:mt-0 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 transition-colors"
                >
                    Set / Update My Preferences
                </Link>
            </div>

            {matches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {matches.map(match => (
                        <UserCard key={match.user.id} match={match} />
                    ))}
                </div>
            ) : (
                <div className="text-center bg-white p-12 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-gray-700">No matches found yet!</h3>
                    <p className="text-gray-500 mt-2">
                        Click the button above to set your preferences and find compatible roommates.
                    </p>
                </div>
            )}
        </div>
    );
};

export default MatchesPage;
