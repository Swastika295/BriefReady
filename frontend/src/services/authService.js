import api, { setInMemoryToken, clearInMemoryToken } from './api';

export const authService = {
  async login(username, password) {
    const response = await api.post('/api/auth/login', {
      username: username.trim(),
      password,
    });
    const data = response.data || {};
    if (data.access_token) {
      setInMemoryToken(data.access_token);
    }
    return data;
  },

  async logout() {
    try {
      await api.post('/api/auth/logout');
    } finally {
      clearInMemoryToken();
    }
  },

  async getCurrentUser() {
    const response = await api.get('/api/auth/me');
    return response.data;
  },
};
