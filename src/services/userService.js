import api from './api';

export const userService = {
  getProfile: () => api.get('/api/user/profile'),
  updateProfile: (data) => api.put('/api/user/profile', data),
  changePassword: (data) => api.put('/api/user/change-password', data),
  updatePreferences: (data) => api.put('/api/user/preferences', data),
  deleteAccount: () => api.delete('/api/user/account'),
};
