import axios from 'axios';

// Base URL for the provided mock API. Set VITE_API_BASE_URL for a local mock
// server (such as json-server) during development or testing.
export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'https://669b3f09276e45187d34eb4e.mockapi.io/api/v1';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Normalizes axios errors into a plain, serializable shape so they can be
// safely stored in Redux state (Redux Toolkit warns on non-serializable
// values, and raw AxiosError objects are not serializable).
export function toErrorMessage(error) {
  if (error.response) {
    const { status, data } = error.response;
    if (status === 404) return 'Requested resource was not found.';
    return (data && (data.message || data.error)) || `Request failed with status ${status}`;
  }
  if (error.request) {
    return 'Unable to reach the server. Please check your connection and try again.';
  }
  return error.message || 'An unexpected error occurred.';
}

export default apiClient;
