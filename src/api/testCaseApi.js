import axiosInstance from './axiosConfig';

export const testCaseApi = {
  getAll: (params) => axiosInstance.get('/testcases', { params }),
  getById: (id) => axiosInstance.get(`/testcases/${id}`),
  create: (data) => axiosInstance.post('/testcases', data),
  update: (id, data) => axiosInstance.put(`/testcases/${id}`, data),
  delete: (id) => axiosInstance.delete(`/testcases/${id}`),
  execute: (id, data) => axiosInstance.put(`/testcases/${id}/execute`, data),
  getStats: () => axiosInstance.get('/testcases/stats/summary'),
};