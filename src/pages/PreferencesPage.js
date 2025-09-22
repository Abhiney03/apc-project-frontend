// src/pages/PreferencesPage.js
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import userService from '../services/userService';
import matchService from '../services/MatchService';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const PreferencesPage = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [preferences, setPreferences] = useState({
        university: '',
        cleanliness: '',
        socialHabits: '',
        sleepSchedule: '',
        diet: '',
        smoking: '',
    });

    useEffect(() => {
        // Fetch the user's current profile to pre-fill the form
        const fetchProfile = async () => {
            try {
                const res = await userService.getMyProfile();
                setPreferences({
                    university: res.data.university || '',
                    cleanliness: res.data.cleanliness || '',
                    socialHabits: res.data.socialHabits || '',
                    sleepSchedule: res.data.sleepSchedule || '',
                    diet: res.data.diet || '',
                    smoking: res.data.smoking || '',
                });
            } catch (error) {
                toast.error("Could not fetch your preferences.");
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPreferences(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const savePromise = matchService.updateUserPreferences(preferences);
        toast.promise(savePromise, {
            loading: 'Saving preferences...',
            success: () => {
                navigate('/matches'); // Navigate to the matches page after saving
                return <b>Preferences saved!</b>;
            },
            error: <b>Could not save preferences.</b>,
        });
    };

    const renderSelect = (name, label, options) => (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
            <select
                id={name}
                name={name}
                value={preferences[name]}
                onChange={handleChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
                <option value="">Select an option</option>
                {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
        </div>
    );

    return (
        <div className="container mx-auto p-8">
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Preferences</h1>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="university" className="block text-sm font-medium text-gray-700">University (for filtering)</label>
                        <input
                            type="text"
                            name="university"
                            id="university"
                            value={preferences.university}
                            onChange={handleChange}
                            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                            placeholder="e.g., Delhi University"
                        />
                    </div>
                    {renderSelect('cleanliness', 'Cleanliness', [
                        { value: 'Tidy', label: 'Very Tidy' },
                        { value: 'Average', label: 'Reasonably Clean' },
                        { value: 'Relaxed', label: 'Relaxed about cleaning' }
                    ])}
                    {renderSelect('socialHabits', 'Social Habits', [
                        { value: 'Quiet', label: 'Quiet home, few guests' },
                        { value: 'Social', label: 'Social, have friends over' },
                        { value: 'Party', label: 'Enjoy hosting parties' }
                    ])}
                    {renderSelect('sleepSchedule', 'Sleep Schedule', [
                        { value: 'EarlyBird', label: 'Early Bird (asleep by 11 PM)' },
                        { value: 'NightOwl', label: 'Night Owl (up past midnight)' }
                    ])}
                    {renderSelect('diet', 'Dietary Preference', [
                        { value: 'Vegetarian', label: 'Vegetarian' },
                        { value: 'NonVegetarian', label: 'Non-Vegetarian' },
                        { value: 'Eggetarian', label: 'Eggetarian' }
                    ])}
                    {renderSelect('smoking', 'Smoking', [
                        { value: 'NonSmoker', label: 'Non-Smoker' },
                        { value: 'Smoker', label: 'Smoker' }
                    ])}
                    <button type="submit" className="w-full py-3 px-4 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700">
                        Save and See Matches
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PreferencesPage;
