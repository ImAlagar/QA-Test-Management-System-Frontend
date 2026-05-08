import axiosInstance from "./axiosConfig";

export const loginApi = async (payload) => {
  const response = await axiosInstance.post("/auth/login", payload);
  return response.data;
};

export const registerApi = async (payload) => {
  const response = await axiosInstance.post("/auth/register", payload);
  return response.data;
};

export const logoutApi = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};

export const getMeApi = async () => {
  const response = await axiosInstance.get("/auth/me");
  return response.data;
};

export const updateProfileApi = async (payload) => {
  const response = await axiosInstance.put("/auth/profile", payload);
  return response.data;
};

export const changePasswordApi = async (payload) => {
  const response = await axiosInstance.put(
    "/auth/change-password",
    payload
  );

  return response.data;
};