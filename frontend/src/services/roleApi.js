import apiClient from './api';

// Role Recommendation API service (placeholder only).
//
// This module centralizes all HTTP calls related to the Role Recommendation
// Engine so that when AI and scoring logic evolve, the rest of the frontend
// does not need to know about URL or payload changes.

export const generateRecommendations = (data) => {
  // Expected payload (later stages):
  // - data may contain either:
  //     * userId only (backend will fetch stored SkillProfile), or
  //     * a full skill profile inline (mirroring SkillContext state).
  //
  // Backend endpoint contract:
  // - POST /api/roles/recommend
  // - Response will include an array of roles with fitScore and reasoning.
  return apiClient.post('/roles/recommend', data);
};

export const getRecommendations = () => {
  // Backend endpoint contract:
  // - GET /api/roles/recommendations
  // - Will return the last saved RoleRecommendation record for the user.
  return apiClient.get('/roles/recommendations');
};

export const selectRole = (roleName) => {
  // Expected payload (later stages):
  // - { roleName, userId? }
  // - userId will typically come from auth context / JWT in headers.
  //
  // Backend endpoint contract:
  // - POST /api/roles/select
  return apiClient.post('/roles/select', { roleName });
};

//
