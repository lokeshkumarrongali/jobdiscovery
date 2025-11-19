import React, { createContext, useCallback, useContext, useState } from 'react';
import {
  generateRecommendations,
  getRecommendations,
  selectRole as selectRoleApi,
} from '../services/roleApi';

// RoleContext (placeholder only).
//
// This context will manage the client-side state for:
// - recommendedRoles: list of role objects with fitScore and reasoning.
// - selectedRole: the role the user has chosen to pursue.
// - loading/error flags for recommendation and selection flows.
//
// In later phases, it will be the single place where the frontend talks to
// the Role Recommendation backend endpoints so pages and components stay clean.

const RoleContext = createContext({
  recommendedRoles: [],
  selectedRole: null,
  status: 'idle', // 'idle' | 'loading' | 'ready' | 'saving' | 'error'
  fetchRecommendations: () => {},
  chooseRole: () => {},
});

export const RoleProvider = ({ children }) => {
  const [recommendedRoles, setRecommendedRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [status, setStatus] = useState('idle');

  const fetchRecommendations = useCallback(async (payload = {}) => {
    setStatus('loading');

    const fallbackRoles = [
      {
        roleName: 'Customer Support Executive (placeholder)',
        category: 'Customer Service',
        fitScore: 0.9,
        fitBucket: 'Best Fit',
        reasoning:
          'Placeholder: you have indicated experience talking to customers.',
        constraintsSummary: 'No special constraints',
      },
      {
        roleName: 'Data Entry Operator (placeholder)',
        category: 'Back Office',
        fitScore: 0.75,
        fitBucket: 'Good Fit',
        reasoning:
          'Placeholder: you are comfortable with basic computer usage.',
        constraintsSummary: 'No special constraints',
      },
    ];

    try {
      const response = await generateRecommendations({ userId: 'demo-user', ...payload });
      const roles = response?.data?.roles || fallbackRoles;
      setRecommendedRoles(roles);
      setStatus('ready');
    } catch (error) {
      console.error('RoleContext.fetchRecommendations error, using fallback roles:', error);
      setRecommendedRoles(fallbackRoles);
      setStatus('ready');
    }
  }, []);

  const chooseRole = async (roleName) => {
    try {
      await selectRoleApi(roleName);
    } catch (error) {
      console.error('RoleContext.chooseRole selectRoleApi error (continuing locally):', error);
    }
    setSelectedRole(roleName);
  };

  return (
    <RoleContext.Provider
      value={{
        recommendedRoles,
        selectedRole,
        status,
        fetchRecommendations,
        chooseRole,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => useContext(RoleContext);

//
