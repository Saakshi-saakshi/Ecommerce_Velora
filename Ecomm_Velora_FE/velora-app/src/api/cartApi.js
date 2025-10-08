// // src/api/cartApi.js
// import api from "./axiosInstance";

// const cartApi = {
//   getCart: () => api.get("/Cart"),
//   addToCart: (productId, quantity) =>
//     api.post("/Cart/add", { productId, quantity }),
//   updateCartItem: (cartItemId, productId, quantity) =>
//     api.put(`/Cart/update/${cartItemId}`, { productId, quantity }),
//   removeItem: (cartItemId) => api.delete(`/Cart/remove/${cartItemId}`),
//   clearCart: () => api.delete("/Cart/clear"),
// };

// export default cartApi;

// src/api/cartApi.js
import api from "./axiosInstance";

const cartApi = {
  getCart: () => api.get("/Cart"),

  // ✅ Backend expects PascalCase
  addToCart: (productId, quantity) =>
    api.post("/Cart/add", { ProductId: productId, Quantity: quantity }),

  // ✅ Backend expects PascalCase here too
  updateCartItem: (cartItemId, productId, quantity) =>
    api.put(`/Cart/update/${cartItemId}`, { ProductId: productId, Quantity: quantity }),

  removeItem: (cartItemId) => api.delete(`/Cart/remove/${cartItemId}`),

  clearCart: () => api.delete("/Cart/clear"),
};

export default cartApi;
