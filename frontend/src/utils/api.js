import axios from 'axios';
const API_BASE = process.env.REACT_APP_API_URL || '';
const api = axios.create({ baseURL: API_BASE });
api.interceptors.request.use(config => { const token = localStorage.getItem('token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
export const ordersAPI = { getAll: (params) => api.get('/api/orders', { params }), getOne: (id) => api.get(`/api/orders/${id}`), create: (data) => api.post('/api/orders', data), updateStatus: (id, status, note) => api.patch(`/api/orders/${id}/status`, { status, note }), delete: (id) => api.delete(`/api/orders/${id}`) };
export const dashboardAPI = { getStats: () => api.get('/api/dashboard') };
export const garmentsAPI = { getAll: () => api.get('/api/garments'), create: (data) => api.post('/api/garments', data), update: (id, data) => api.put(`/api/garments/${id}`, data), delete: (id) => api.delete(`/api/garments/${id}`) };
export default api;
