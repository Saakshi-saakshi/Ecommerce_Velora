import api from "./axiosInstance";

// ✅ Get all reviews for a specific product
export const getReviewsByProduct = async (productId) => {
  const res = await api.get(`/review/product/${productId}`);
  return res.data;
};

// ✅ Add a new review
export const addReview = async (data) => {
  const res = await api.post("/review/add", data);
  return res.data;
};

// ✅ Update existing review
export const updateReview = async (id, data) => {
  const res = await api.put(`/review/update/${id}`, data);
  return res.data;
};

// ✅ Delete a review
export const deleteReview = async (id) => {
  const res = await api.delete(`/review/delete/${id}`);
  return res.data;
};
