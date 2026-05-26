import api from "./client";

// ─── Auth ─────────────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  logout: () => api.post("/auth/logout"),
  refresh: () => api.post("/auth/refresh"),
  getMe: () => api.get("/auth/me"),
  forgotPassword: (data) => api.post("/auth/forgot-password", data),
  resetPassword: (data) => api.post("/auth/reset-password", data),
};

// ─── Orders ───────────────────────────────────────────────────
export const orderApi = {
  // USER
  createOrder: (formData) =>
    api.post("/orders", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  getMyOrders: () => api.get("/orders/my"),
  getMyOrder: (id) => api.get(`/orders/my/${id}`),

  // SELLER
  getAllOrders: (params) => api.get("/orders/all", { params }),
  getStats: () => api.get("/orders/stats"),
  updateOrderStatus: (id, data) => api.patch(`/orders/${id}/status`, data),
  updateDeliveryStatus: (id, data) => api.patch(`/orders/${id}/delivery-status`, data),
  deleteOrder: (id) => api.delete(`/orders/${id}`),

  // DESIGNER
  getDesignerOrders: (params) => api.get("/orders/designer", { params }),
  updateDesignerStatus: (id, data) => api.patch(`/orders/${id}/designer-status`, data),
};

// ─── Gallery ──────────────────────────────────────────────────
export const galleryApi = {
  getAll: () => api.get("/gallery"),
  create: (formData) =>
    api.post("/gallery", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  delete: (id) => api.delete(`/gallery/${id}`),
};
