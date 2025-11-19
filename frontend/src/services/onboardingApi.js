import apiClient from './api';

export const startOnboarding = () => {
  return apiClient.post('/onboarding/start');
};

export const sendAnswer = (sessionId, answer) => {
  return apiClient.post('/onboarding/answer', { sessionId, answer });
};

export const getProgress = (sessionId) => {
  return apiClient.get('/onboarding/progress', { params: { sessionId } });
};

export const resetOnboarding = (sessionId) => {
  return apiClient.post('/onboarding/reset', { sessionId });
};
