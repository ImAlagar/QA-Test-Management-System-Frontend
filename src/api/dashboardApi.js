import axiosInstance from './axiosConfig';

export const dashboardApi = {
  getStats: async () => {
    try {
      const response = await axiosInstance.get('/dashboard/stats');
      return response;
    } catch (error) {
      console.error('Dashboard API error:', error);
      throw error;
    }
  },
  getActivities: (params) => axiosInstance.get('/dashboard/activities', { params }),
  getPerformance: () => axiosInstance.get('/dashboard/performance'),
};