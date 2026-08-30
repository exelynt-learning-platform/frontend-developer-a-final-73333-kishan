import apiClient from './apiClient';

const RESOURCE = '/employee';

// Thin service layer wrapping HTTP calls for the employee resource.
// Kept free of Redux/UI concerns so it can be unit tested and mocked in
// isolation from the store.
const employeeApi = {
  getAll: () => apiClient.get(RESOURCE).then((res) => res.data),

  getById: (id) => apiClient.get(`${RESOURCE}/${id}`).then((res) => res.data),

  create: (employee) => apiClient.post(RESOURCE, employee).then((res) => res.data),

  update: (id, employee) =>
    apiClient.put(`${RESOURCE}/${id}`, employee).then((res) => res.data),

  remove: (id) => apiClient.delete(`${RESOURCE}/${id}`).then((res) => res.data),
};

export default employeeApi;
