import axiosInstance from "./axiosConfig";

export const getBugs = async () => {
  const response = await axiosInstance.get("/bugs");

  return response.data;
};

export const createBug = async (data) => {
  const response = await axiosInstance.post("/bugs", data);

  return response.data;
};

export const updateBug = async ({ id, data }) => {
  const response = await axiosInstance.put(`/bugs/${id}`, data);

  return response.data;
};

export const deleteBug = async (id) => {
  const response = await axiosInstance.delete(`/bugs/${id}`);

  return response.data;
};