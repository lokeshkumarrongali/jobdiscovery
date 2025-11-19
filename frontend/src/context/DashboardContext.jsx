import React, { createContext, useContext, useState } from 'react';
// import { getDashboardSummary } from '../services/dashboardApi';

// DashboardContext (placeholder only).
//
// Holds a unified snapshot of the guidance pipeline for the Dashboard page.
// - dashboardSummary: object shaped like DashboardSummaryShape.
// - status: 'idle' | 'loading' | 'ready' | 'error'.
// - fetchSummary(): will later call the backend to hydrate data.

const DashboardContext = createContext({
  dashboardSummary: null,
  status: 'idle',
  fetchSummary: () => {},
});

export const DashboardProvider = ({ children }) => {
  const [dashboardSummary, setDashboardSummary] = useState(null);
  const [status, setStatus] = useState('idle');

  const fetchSummary = async () => {
    setStatus('loading');
    // TODO: Replace with real API call: const { data } = await getDashboardSummary();
    // For now, we use a static placeholder that mirrors the backend dummy.
    const dummy = {
      userId: 'demo-user',
      profile: {
        totalSkills: 5,
        topSkills: ['Communication (placeholder)', 'Basic Computer Usage'],
      },
      role: {
        selectedRole: 'Customer Support Executive (placeholder)',
      },
      roadmap: {
        totalWeeks: 8,
        completedWeeks: 2,
        progressPercent: 25,
      },
      jobs: {
        recommendedCount: 3,
        savedJobsCount: 1,
        appliedJobsCount: 0,
      },
    };

    setDashboardSummary(dummy);
    setStatus('ready');
  };

  return (
    <DashboardContext.Provider value={{ dashboardSummary, status, fetchSummary }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);

//
