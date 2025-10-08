// // // import axios from "axios";

// // // const api = axios.create({
// // //   baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5149/api",
// // // });

// // // // Automatically attach token if it exists
// // // api.interceptors.request.use((config) => {
// // //   const token = localStorage.getItem("token");
// // //   if (token) {
// // //     config.headers.Authorization = `Bearer ${token}`;
// // //   }
// // //   return config;
// // // });

// // // export default api;

// // // src/api/axiosInstance.js
// // import axios from "axios";

// // const api = axios.create({
// //   baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5149/api",
// //   headers: {
// //     "Content-Type": "application/json",   // ✅ required for .NET backend
// //   },
// // });

// // // Automatically attach token if it exists
// // api.interceptors.request.use((config) => {
// //   const token = localStorage.getItem("token");
// //   if (token) {
// //     config.headers.Authorization = `Bearer ${token}`;
// //   }
// //   return config;
// // });

// // export default api;


// // src/api/axiosInstance.js
// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5149/api",
//   headers: {
//     "Content-Type": "application/json", // ✅ Required for .NET backend
//   },
// });

// // ✅ Automatically attach JWT token to every request
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     } else {
//       console.warn("⚠️ No token found for request:", config.url);
//     }
//     return config;
//   },
//   (error) => {
//     console.error("❌ Request interceptor error:", error);
//     return Promise.reject(error);
//   }
// );

// export default api;

// src/api/axiosInstance.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5149/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Attach token automatically if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
