import apiClient from './api';

// Dashboard API service (placeholder only).
//
// Wraps the dashboard summary endpoint so hooks and components can stay
// decoupled from URL details.

export const getDashboardSummary = () => {
  // Backend contract (later):
  // - GET /api/dashboard/summary
  // - Response body matches DashboardSummaryShape.
  return apiClient.get('/dashboard/summary');
};

//
