import { api, refreshSession } from './api';

const data = (res) => res.data.data;
const message = (res) => res.data.message;

export const authService = {
  login: (body) => api.post('/auth/login', body).then(data),
  refresh: () => refreshSession(),
  logout: () => api.post('/auth/logout').then(message),
  me: () => api.get('/auth/me').then(data),
  forgotPassword: (body) => api.post('/auth/forgot-password', body).then(message),
  resetPassword: (body) => api.post('/auth/reset-password', body).then(message),
  changePassword: (body) => api.post('/auth/change-password', body).then(message),
};

export const leadService = {
  create: (body) => api.post('/leads', body).then(message),
};

export const adminService = {
  stats: () => api.get('/admin/stats').then(data),
  leads: (params) => api.get('/admin/leads', { params }).then(data),
  lead: (id) => api.get(`/admin/leads/${encodeURIComponent(id)}`).then(data),
  updateLead: (id, body) => api.patch(`/admin/leads/${encodeURIComponent(id)}`, body).then(data),
  deleteLead: (id) => api.delete(`/admin/leads/${encodeURIComponent(id)}`).then(message),
};
