import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Onboarding endpoints placeholder
export const onboardingApi = {
  startConversation: (payload) => {
    // TODO: Connect to onboarding controller once implemented
    return apiClient.post('/onboarding/placeholder', payload);
  },
};

// Skill extraction endpoints placeholder
export const skillApi = {
  analyzeSkills: (payload) => {
    // TODO: Replace with actual skill extraction route
    return apiClient.post('/skills/placeholder', payload);
  },
};

// Role recommendation endpoints placeholder
export const roleApi = {
  recommendRoles: (payload) => {
    // TODO: Plug in AI role matching logic later
    return apiClient.post('/roles/placeholder', payload);
  },
};

// Roadmap generation endpoints placeholder
export const roadmapApi = {
  generateRoadmap: (payload) => {
    // TODO: Replace with roadmap generation microservice
    return apiClient.post('/roadmap/placeholder', payload);
  },
};

// Job recommendations endpoints placeholder
export const jobsApi = {
  fetchJobs: (payload) => {
    // TODO: Integrate with jobs engine once ready
    return apiClient.post('/jobs/placeholder', payload);
  },
};

// AI agent orchestration endpoints placeholder
export const aiAgentApi = {
  invokeAgent: (payload) => {
    // TODO: Wire up to AI agent router later
    return apiClient.post('/ai-agent/placeholder', payload);
  },
};

// Authentication endpoints placeholder
export const authApi = {
  authenticate: (payload) => {
    // TODO: Connect to auth service after JWT strategy defined
    return apiClient.post('/auth/placeholder', payload);
  },
};

export default apiClient;
