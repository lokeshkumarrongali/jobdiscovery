import apiClient from './api';

// Skill extraction API service (placeholder only).
//
// This module centralizes all HTTP calls related to the Skill Extraction &
// Profile Builder workflow so that later AI logic and backend changes only
// need to be updated in one place.

export const extractSkills = (data) => {
  // Expected payload shape (later):
  // - data = {
  //     userId,
  //     answers: [{ questionId, answerText, metadata }, ...],
  //     context: { language, literacyHints, deviceInfo?, ... }
  //   }
  //
  // TODO: Connect to backend POST /api/skill/extract
  // TODO: Attach auth headers or session identifiers when auth is ready.
  return apiClient.post('/skill/extract', data);
};

export const updateProfile = (skills) => {
  // Expected payload shape (later):
  // - skills = {
  //     userId,
  //     technicalSkills: [...],
  //     softSkills: [...],
  //     interests: [...],
  //     experienceLevel,
  //     inferredTags: [...],
  //   }
  //
  // TODO: Connect to backend POST /api/skill/update-profile
  // TODO: Handle optimistic updates in SkillContext when saving profile.
  return apiClient.post('/skill/update-profile', skills);
};

export const getSkills = () => {
  // TODO: Connect to backend GET /api/skill/get
  // TODO: Derive userId from auth context instead of query params.
  return apiClient.get('/skill/get');
};
