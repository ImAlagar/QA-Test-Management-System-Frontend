import axiosInstance from "./axiosConfig";

export const getTestCases = async (params) => {
  const response = await axiosInstance.get("/testcases", {
    params,
  });

  return response.data;
};

export const getTestCaseById = async (id) => {
  const response = await axiosInstance.get(`/testcases/${id}`);

  return response.data;
};

export const createTestCase = async (data) => {
  const response = await axiosInstance.post("/testcases", data);

  return response.data;
};

export const updateTestCase = async ({ id, data }) => {
  const response = await axiosInstance.put(`/testcases/${id}`, data);

  return response.data;
};

export const deleteTestCase = async (id) => {
  const response = await axiosInstance.delete(`/testcases/${id}`);

  return response.data;
};

export const executeTestCase = async ({ id, data }) => {
  const response = await axiosInstance.post(
    `/testcases/${id}/execute`,
    data
  );

  return response.data;
};

export const getTestCaseStats = async () => {
  const response = await axiosInstance.get(
    "/testcases/stats/summary"
  );

  return response.data;
};