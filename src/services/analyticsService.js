import api from './api';

export const analyticsService = {
  getDashboardStats: () => api.get('/api/analytics/dashboard'),
  getUsageStats: () => api.get('/api/analytics/usage'),
  getLearningProgress: () => api.get('/api/analytics/learning-progress'),
};
