import axiosInstance from "./axiosConfig";

export const getDashboardStats = async () => {
  const response = await axiosInstance.get("/dashboard/stats");
  return response.data;
};

export const getDashboardPerformance = async () => {
  const response = await axiosInstance.get(
    "/dashboard/performance"
  );

  return response.data;
};

export const getActivities = async ({
  limit = 20,
  entityType = "",
}) => {
  const response = await axiosInstance.get(
    `/dashboard/activities?limit=${limit}&entityType=${entityType}`
  );

  return response.data;
};