import axiosInstance from './axiosConfig';

export const uploadApi = {
  uploadTestCaseScreenshot: (file, testCaseId) => {
    const formData = new FormData();
    formData.append('screenshot', file);
    formData.append('testCaseId', testCaseId);
    return axiosInstance.post('/upload/testcase-screenshot', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  uploadBugScreenshot: (file, bugId) => {
    const formData = new FormData();
    formData.append('screenshot', file);
    formData.append('bugId', bugId);
    return axiosInstance.post('/upload/bug-screenshot', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deleteScreenshot: (type, id) => axiosInstance.delete(`/upload/${type}-screenshot/${id}`),
  getTestCaseScreenshots: (testCaseId) => axiosInstance.get(`/upload/testcase/${testCaseId}`),
  getBugScreenshots: (bugId) => axiosInstance.get(`/upload/bug/${bugId}`),
};