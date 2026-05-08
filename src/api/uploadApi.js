import axiosInstance from "./axiosConfig";

// ===============================
// TESTCASE SCREENSHOTS
// ===============================

export const uploadTestCaseScreenshot = async ({
  testCaseId,
  image,
}) => {
  const formData = new FormData();

  formData.append("screenshot", image);
  formData.append("testCaseId", testCaseId);

  const response = await axiosInstance.post(
    "/upload/testcase-screenshot",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const uploadMultipleTestCaseScreenshots = async ({
  testCaseId,
  images,
}) => {
  const formData = new FormData();

  formData.append("testCaseId", testCaseId);

  images.forEach((file) => {
    formData.append("screenshots", file);
  });

  const response = await axiosInstance.post(
    "/upload/testcase-screenshots/multiple",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const getTestCaseScreenshots = async (testCaseId) => {
  const response = await axiosInstance.get(
    `/upload/testcase/${testCaseId}`
  );

  return response.data;
};

// ===============================
// BUG SCREENSHOTS
// ===============================

export const uploadBugScreenshot = async ({
  bugId,
  image,
}) => {
  const formData = new FormData();

  formData.append("screenshot", image);
  formData.append("bugId", bugId);

  const response = await axiosInstance.post(
    "/upload/bug-screenshot",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const uploadMultipleBugScreenshots = async ({
  bugId,
  images,
}) => {
  const formData = new FormData();

  formData.append("bugId", bugId);

  images.forEach((file) => {
    formData.append("screenshots", file);
  });

  const response = await axiosInstance.post(
    "/upload/bug-screenshots/multiple",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const getBugScreenshots = async (bugId) => {
  const response = await axiosInstance.get(
    `/upload/bug/${bugId}`
  );

  return response.data;
};