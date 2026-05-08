import api from "../api/axiosConfig";

const uploadService = {
  uploadTestCaseScreenshot: (formData) =>
    api.post(
      "/upload/testcase-screenshot",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    ),

  uploadMultipleTestCaseScreenshots: (
    formData
  ) =>
    api.post(
      "/upload/testcase-screenshots/multiple",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    ),

  getTestCaseScreenshots: (
    testCaseId
  ) =>
    api.get(`/upload/testcase/${testCaseId}`),

  uploadBugScreenshot: (formData) =>
    api.post(
      "/upload/bug-screenshot",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    ),

  uploadMultipleBugScreenshots: (
    formData
  ) =>
    api.post(
      "/upload/bug-screenshots/multiple",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    ),

  getBugScreenshots: (bugId) =>
    api.get(`/upload/bug/${bugId}`),
};

export default uploadService;