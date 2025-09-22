// src/services/matchService.js
import api from './api';

const updateUserPreferences = (preferences) => {
  return api.put('/matches/preferences', preferences);
};

const getMatches = () => {
  return api.get('/matches');
};

const matchService = {
  updateUserPreferences,
  getMatches,
};

export default matchService;
