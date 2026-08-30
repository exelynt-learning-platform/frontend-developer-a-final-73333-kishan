import apiClient from './apiClient';

const RESOURCE = '/country';

const countryApi = {
  getAll: () => apiClient.get(RESOURCE).then((res) => res.data),
};

export default countryApi;
