import apiClient from './api';

// Mentor API service (placeholder only).
//
// Wraps calls to the Unified AI Mentor backend so the UI can remain
// decoupled from endpoint details.

export const askMentor = (question) => {
  // POST /api/ai/ask
  return apiClient.post('/ai/ask', { question });
};

export const callFunction = (data) => {
  // POST /api/ai/function-call
  return apiClient.post('/ai/function-call', data);
};

export const getContext = (userId) => {
  // GET /api/ai/context/:userId
  return apiClient.get(`/ai/context/${userId}`);
};

//
