// src/api/orderApi.js
import api from "./axiosInstance";

// ✅ Customer - Place new order
export const placeOrder = async (orderData) => {
  return await api.post("/Order/place", orderData);
};

// ✅ Customer - Get their own orders
export const getMyOrders = async () => {
  return await api.get("/Order/my");
};

// ✅ Seller - Get all orders for their products
export const getSellerOrders = async () => {
  return await api.get("/Order/my-seller");
};

// ✅ Admin - Get all orders of a specific customer
export const getOrdersByCustomerId = async (customerId) => {
  return await api.get(`/Order/customer/${customerId}`);
};

// ✅ Admin - Get orders containing a specific product
export const getOrdersByProductId = async (productId) => {
  return await api.get(`/Order/product/${productId}`);
};

// ✅ Admin - Get orders for a specific seller
export const getOrdersBySellerId = async (sellerId) => {
  return await api.get(`/Order/seller/${sellerId}`);
};

// ✅ (Optional) Update order status (for Seller/Admin)
export const updateOrderStatus = async (orderId, status) => {
  return await api.put(`/Order/${orderId}/status`, { status });
};

export default {
  placeOrder,
  getMyOrders,
  getSellerOrders,
  getOrdersByCustomerId,
  getOrdersByProductId,
  getOrdersBySellerId,
  updateOrderStatus,
};
