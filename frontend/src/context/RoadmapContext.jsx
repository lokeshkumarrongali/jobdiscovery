import React, { createContext, useContext, useState } from 'react';
import {
  generateRoadmap as generateRoadmapApi,
  getRoadmap as getRoadmapApi,
  updateRoadmap as updateRoadmapApi,
} from '../services/roadmapApi';

// RoadmapContext (placeholder only).
//
// This context manages the client-side view of the Job-Ready Roadmap:
// - roadmapState: 'idle' | 'loading' | 'ready' | 'updating' | 'error'.
// - weeks: array of week objects.
// - selectedRole (optional shadow copy, main source of truth stays in RoleContext).
// - generate, fetch, update: actions that will later talk to the backend.

const RoadmapContext = createContext({
  roadmapState: 'idle',
  weeks: [],
  selectedRole: null,
  generate: () => {},
  fetch: () => {},
  update: () => {},
});

export const RoadmapProvider = ({ children }) => {
  const [roadmapState, setRoadmapState] = useState('idle');
  const [weeks, setWeeks] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [summary, setSummary] = useState(null);

  const generate = async ({ roleName, experienceLevel, constraints }) => {
    setRoadmapState('loading');
    setSelectedRole(roleName);

    const fallbackWeeks = [
      {
        weekNumber: 1,
        title: 'Week 1: Foundations (placeholder)',
        modules: ['Understand the basics of your chosen role (placeholder)'],
        tasks: ['Watch one short video and write 3 learnings (placeholder)'],
      },
      {
        weekNumber: 2,
        title: 'Week 2: Practice (placeholder)',
        modules: ['Do small, real-world practice tasks (placeholder)'],
        tasks: ['Do 2 mock conversations with a friend (placeholder)'],
      },
    ];

    try {
      const response = await generateRoadmapApi({
        userId: 'demo-user',
        selectedRole: roleName,
        experienceLevel,
        constraints,
      });
      const apiWeeks = response?.data?.weeks || fallbackWeeks;
      setWeeks(apiWeeks);
      setSummary(response?.data?.summary || null);
      setRoadmapState('ready');
    } catch (error) {
      console.error('RoadmapContext.generate error, using fallback weeks:', error);
      setWeeks(fallbackWeeks);
      setSummary({ focus: 'Placeholder roadmap', coreSkills: [] });
      setRoadmapState('ready');
    }
  };

  const fetch = async () => {
    try {
      const response = await getRoadmapApi();
      const data = response?.data?.data;
      if (data) {
        setSelectedRole(data.selectedRole || null);
        setWeeks(data.weeks || []);
        setRoadmapState('ready');
      }
    } catch (error) {
      console.error('RoadmapContext.fetch error:', error);
    }
  };

  const update = async (nextWeeks) => {
    setRoadmapState('updating');
    setWeeks(nextWeeks);
    try {
      await updateRoadmapApi({ selectedRole, weeks: nextWeeks });
      setRoadmapState('ready');
    } catch (error) {
      console.error('RoadmapContext.update error (state updated locally only):', error);
      setRoadmapState('ready');
    }
  };

  return (
    <RoadmapContext.Provider
      value={{ roadmapState, weeks, selectedRole, summary, generate, fetch, update }}
    >
      {children}
    </RoadmapContext.Provider>
  );
};

export const useRoadmap = () => useContext(RoadmapContext);

//
