import api from './api';

export const translationService = {
  translate: (data) => api.post('/api/translate', data),
  detectLanguage: (text) => api.post('/api/translate/detect', { text }),
  getLanguages: () => api.get('/api/translate/languages'),
};
