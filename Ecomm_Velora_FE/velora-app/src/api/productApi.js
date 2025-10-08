import api from "./axiosInstance";

// 🔸 Get all products
export const getAllProducts = async () => {
  const res = await api.get("/Product");
  return res.data;
};

// 🔸 Get product by ID
export const getProductById = async (id) => {
  const res = await api.get(`/Product/${id}`);
  return res.data;
};

// 🔸 Get products by category name
export const getProductsByCategory = async (categoryName) => {
  const res = await api.get(`/Product/category/name/${categoryName}`);
  return res.data;
};

// 🔸 Get products by price range
export const getProductsByPriceRange = async (min, max) => {
  const res = await api.get(`/Product/price?min=${min}&max=${max}`);
  return res.data;
};

// 🔸 Search products by name
export const getProductsByName = async (name) => {
  const res = await api.get(`/Product/name/${name}`);
  return res.data;
};
