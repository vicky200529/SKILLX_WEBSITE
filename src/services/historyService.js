import api from './api';

export const historyService = {
  getAll: (params) => api.get('/api/history', { params }),
  getById: (id) => api.get(`/api/history/${id}`),
  delete: (id) => api.delete(`/api/history/${id}`),
  clearAll: () => api.delete('/api/history'),
  save: (data) => api.post('/api/history', data),
};
