import api from './api';

export const briefService = {
  // Project Requests
  async createRequest(payload) {
    const body = typeof payload === 'string'
      ? { raw_text: payload, content: payload, request_text: payload }
      : payload;
    const response = await api.post('/api/requests', body);
    return response.data;
  },

  async listRequests() {
    const response = await api.get('/api/requests');
    const data = response.data;
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.items)) return data.items;
    if (Array.isArray(data?.requests)) return data.requests;
    return [];
  },

  async getRequest(requestId) {
    const response = await api.get(`/api/requests/${requestId}`);
    return response.data;
  },

  async deleteRequest(requestId) {
    const response = await api.delete(`/api/requests/${requestId}`);
    return response.data;
  },

  // Analysis
  async runAnalysis(requestId) {
    const response = await api.post(`/api/requests/${requestId}/analyze`);
    return response.data;
  },

  async getAnalysis(requestId) {
    const response = await api.get(`/api/requests/${requestId}/analysis`);
    return response.data;
  },

  async getRequirements(requestId) {
    const response = await api.get(`/api/requests/${requestId}/requirements`);
    return response.data;
  },

  async getQuestions(requestId) {
    const response = await api.get(`/api/requests/${requestId}/questions`);
    return response.data;
  },

  async getReadiness(requestId) {
    const response = await api.get(`/api/requests/${requestId}/readiness`);
    return response.data;
  },

  async getConflicts(requestId) {
    const response = await api.get(`/api/requests/${requestId}/conflicts`);
    return response.data;
  },

  async runScopeAnalysis(requestId, payload = {}) {
    const response = await api.post(`/api/requests/${requestId}/scope-analysis`, payload);
    return response.data;
  },

  // Project Brief
  async generateBrief(requestId) {
    const response = await api.post(`/api/requests/${requestId}/generate-brief`);
    return response.data;
  },

  async getBrief(requestId) {
    const response = await api.get(`/api/requests/${requestId}/brief`);
    return response.data;
  },

  async updateBrief(requestId, briefPayload) {
    const response = await api.put(`/api/requests/${requestId}/brief`, briefPayload);
    return response.data;
  },
};
