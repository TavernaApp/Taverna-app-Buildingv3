import axios from 'axios';
import { BASE_URL } from '@env';

// Create a pre-configured axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Attach the bearer token (if provided) for every request
export const attachToken = token => {
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common['Authorization'];
  }
};

/* -------------------------------------------------------------------------- */
/*                                   USERS                                    */
/* -------------------------------------------------------------------------- */
export const getRecentVisits = () => apiClient.get('/api/users/me/recent-visits');
export const getFollowingRecentVisits = () =>
  apiClient.get('/api/users/followinguser/recent-visits');
export const getUserRecentVisits = userId => apiClient.get(`/api/users/${userId}/recent-visits`);

/* -------------------------------------------------------------------------- */
/*                                   BARS                                     */
/* -------------------------------------------------------------------------- */
export const getBarRatings = barId => apiClient.get(`/api/bars/${barId}/ratings`);

// Add further API helpers as needed ...

export default apiClient;
