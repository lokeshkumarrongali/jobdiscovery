import apiClient from './api';

// Job Matching API service (placeholder only).
//
// Wraps all HTTP calls for the Jobs module so components and contexts do not
// need to know exact URLs or payload shapes.

export const getJobMatches = () => {
  // Backend contract (later):
  // - GET /api/jobs/match
  // - Will accept filters via query params or user context.
  return apiClient.get('/jobs/match');
};

export const saveJob = (jobId) => {
  // Backend contract (later):
  // - POST /api/jobs/save
  // - Body: { jobId, userId? }
  return apiClient.post('/jobs/save', { jobId });
};

export const getSavedJobs = () => {
  // Backend contract (later):
  // - GET /api/jobs/saved
  return apiClient.get('/jobs/saved');
};

export const applyToJob = (jobId) => {
  // Backend contract (later):
  // - POST /api/jobs/apply
  // - Body: { jobId, userId? }
  return apiClient.post('/jobs/apply', { jobId });
};

//
