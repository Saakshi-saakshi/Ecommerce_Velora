// src/api/paymentApi.js
import api from "./axiosInstance";

const paymentApi = {
  makePayment: (orderId) =>
    api.post("/payment/make", { orderId }),

  getMyPayments: () =>
    api.get("/payment/my"),

  getPaymentsByOrder: (orderId) =>
    api.get(`/payment/order/${orderId}`),
};

export default paymentApi;
