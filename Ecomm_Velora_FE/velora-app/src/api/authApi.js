import api from "./axiosInstance";

// 🔸 Register a new user
export const registerUser = async (data) => {
  return await api.post("/Auth/register", data);
};

// 🔸 Login
export const loginUser = async (data) => {
  return await api.post("/Auth/login", data);
};

// 🔸 Forgot Password
export const forgotPassword = async (email) => {
  return await api.post("/Auth/forgot-password", { Email: email });
};

// 🔸 Reset Password
export const resetPassword = async (data) => {
  return await api.post("/Auth/reset-password", data);
};

// 🔸 Get Profile
export const getProfile = async () => {
  return await api.get("/Auth/profile");
};

// 🔸 Update Profile
export const updateProfile = async (data) => {
  return await api.put("/Auth/profile", data);
};

// 🔸 Admin - Get User By ID
export const getUserById = async (id) => {
  return await api.get(`/Auth/user/${id}`);
};

// 🔸 Admin - Get User By Email
export const getUserByEmail = async (email) => {
  return await api.get(`/Auth/user/by-email/${email}`);
};
