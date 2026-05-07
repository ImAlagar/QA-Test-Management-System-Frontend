import axiosInstance from './axiosConfig';

export const authApi = {
  login: (email, password) => {
    console.log('📤 Making login API call to:', '/auth/login');
    console.log('📤 Request data:', { email, password });
    return axiosInstance.post('/auth/login', { email, password });
  },
  register: (userData) => {
    console.log('📤 Making register API call');
    return axiosInstance.post('/auth/register', userData);
  },
  getMe: () => {
    console.log('📤 Making getMe API call');
    return axiosInstance.get('/auth/me');
  },
  logout: () => {
    console.log('📤 Making logout API call');
    return axiosInstance.post('/auth/logout');
  },
  updateProfile: (data) => {
    console.log('📤 Making updateProfile API call');
    return axiosInstance.put('/auth/profile', data);
  },
  changePassword: (data) => {
    console.log('📤 Making changePassword API call');
    return axiosInstance.put('/auth/change-password', data);
  },
};