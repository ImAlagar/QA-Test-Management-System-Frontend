import axiosInstance from './axiosConfig';

export const bugApi = {
  getAll: (params) => axiosInstance.get('/bugs', { params }),
  getById: (id) => axiosInstance.get(`/bugs/${id}`),
  create: (data) => axiosInstance.post('/bugs', data),
  update: (id, data) => axiosInstance.put(`/bugs/${id}`, data),
  delete: (id) => axiosInstance.delete(`/bugs/${id}`),
  assign: (id, assignedTo) => axiosInstance.put(`/bugs/${id}/assign`, { assignedTo }),
  changeStatus: (id, status, resolutionNotes) => 
    axiosInstance.put(`/bugs/${id}/status`, { status, resolutionNotes }),
  getStats: () => axiosInstance.get('/bugs/stats/summary'),
};