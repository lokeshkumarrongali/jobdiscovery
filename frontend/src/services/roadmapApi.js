import apiClient from './api';

// Roadmap API service (placeholder only).
//
// This module wraps all HTTP calls for the Job-Ready Roadmap Generator so
// the rest of the frontend can stay decoupled from URL details.

export const generateRoadmap = (payload) => {
  // Backend contract (later):
  // - POST /api/roadmap/generate
  // - Body: { userId?, selectedRole, experienceLevel?, constraints? }
  return apiClient.post('/roadmap/generate', payload);
};

export const getRoadmap = () => {
  // Backend contract (later):
  // - GET /api/roadmap/get
  // - Will return the saved roadmap for the current user.
  return apiClient.get('/roadmap/get');
};

export const updateRoadmap = (data) => {
  // Backend contract (later):
  // - POST /api/roadmap/update
  // - Body: complete or partial roadmap document with updated weeks/tasks.
  return apiClient.post('/roadmap/update', data);
};

//
