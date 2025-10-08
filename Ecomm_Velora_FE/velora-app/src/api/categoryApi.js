import api from "./axiosInstance";

// 🔸 Get all categories
export const getAllCategories = async () => {
  const res = await api.get("/Category");
  return res.data;
};

// 🔸 Get category by ID
export const getCategoryById = async (id) => {
  const res = await api.get(`/Category/${id}`);
  return res.data;
};
