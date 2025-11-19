import React, { createContext, useContext, useState } from 'react';
import { extractSkills as extractSkillsApi, updateProfile as updateProfileApi } from '../services/skillApi';

// Client-side skill profile state.
// Now calls the backend Skill Extraction API and falls back to a
// simple front-end keyword demo if the request fails.

const SkillContext = createContext({
  skillState: 'idle', // 'idle' | 'extracting' | 'ready' | 'saving' | 'error'
  technicalSkills: [],
  softSkills: [],
  inferredInterests: [],
  experienceLevel: null,
  inferredTags: [],
  personalityTraits: [],
  extract: () => {},
  update: () => {},
  fetch: () => {},
});

export const SkillProvider = ({ children }) => {
  const [skillState, setSkillState] = useState('idle');
  const [technicalSkills, setTechnicalSkills] = useState([]);
  const [softSkills, setSoftSkills] = useState([]);
  const [inferredInterests, setInferredInterests] = useState([]);
  const [experienceLevel, setExperienceLevel] = useState(null);
  const [inferredTags, setInferredTags] = useState([]);
  const [personalityTraits, setPersonalityTraits] = useState([]);
  const [profileSnapshot, setProfileSnapshot] = useState(null);

  const extractWithFallback = (answers) => {
    const combined = answers.map((a) => String(a.answer || '')).join(' ').toLowerCase();

    const detectedTechnical = [];
    const pushIfIncluded = (keyword, label) => {
      if (combined.includes(keyword) && !detectedTechnical.includes(label)) {
        detectedTechnical.push(label);
      }
    };

    pushIfIncluded('react', 'React');
    pushIfIncluded('node', 'Node.js');
    pushIfIncluded('javascript', 'JavaScript');
    pushIfIncluded('mongodb', 'MongoDB');
    pushIfIncluded('sql', 'SQL');

    if (detectedTechnical.length === 0) {
      detectedTechnical.push('General programming');
    }

    const soft = ['Communication'];
    const interests = ['Web development'];
    let level = 'beginner';
    if (combined.includes('3') || combined.includes('4')) {
      level = 'intermediate';
    }
    if (combined.includes('5') || combined.includes('6') || combined.includes('7')) {
      level = 'advanced';
    }

    setTechnicalSkills(detectedTechnical);
    setSoftSkills(soft);
    setInferredInterests(interests);
    setExperienceLevel(level);
    setInferredTags([]);
    setPersonalityTraits(['Empathetic']);
    const snapshot = {
      technicalSkills: detectedTechnical,
      softSkills: soft,
      interests,
      experienceLevel: level,
      inferredTags: [],
      personalityTraits: ['Empathetic'],
    };
    setSkillState('ready');
    setProfileSnapshot(snapshot);
    return snapshot;
  };

  const extract = async (answers) => {
    if (!Array.isArray(answers) || answers.length === 0) {
      return;
    }

    setSkillState('extracting');

    try {
      const payload = {
        userId: 'demo-user',
        answers: answers.map((a, index) => ({
          questionId: a.id || `q${index + 1}`,
          answerText: a.answer,
        })),
        context: { source: 'onboarding-demo' },
      };

      const response = await extractSkillsApi(payload);
      const data = response?.data?.data || {};
      const snapshot = {
        technicalSkills: data.technicalSkills || [],
        softSkills: data.softSkills || [],
        interests: data.interests || [],
        experienceLevel: data.experienceLevel || null,
        inferredTags: data.inferredTags || [],
        personalityTraits: data.personalityTraits || [],
      };

      setTechnicalSkills(snapshot.technicalSkills);
      setSoftSkills(snapshot.softSkills);
      setInferredInterests(snapshot.interests);
      setExperienceLevel(snapshot.experienceLevel);
      setInferredTags(snapshot.inferredTags);
      setPersonalityTraits(snapshot.personalityTraits);
      setProfileSnapshot(snapshot);
      setSkillState('ready');
      return snapshot;
    } catch (error) {
      console.error('SkillContext.extract API error, falling back to local logic:', error);
      return extractWithFallback(answers);
    }
  };

  const buildCurrentSnapshot = () => ({
    technicalSkills,
    softSkills,
    interests: inferredInterests,
    experienceLevel,
    inferredTags,
    constraints: profileSnapshot?.constraints || null,
  });

  const persistProfile = async ({ constraints, snapshot } = {}) => {
    const payloadSnapshot = snapshot || profileSnapshot || buildCurrentSnapshot();
    if (!payloadSnapshot || payloadSnapshot.technicalSkills.length === 0) {
      console.warn('No skill snapshot available to persist');
      return payloadSnapshot;
    }

    const payload = {
      userId: 'demo-user',
      technicalSkills: payloadSnapshot.technicalSkills,
      softSkills: payloadSnapshot.softSkills,
      interests: payloadSnapshot.interests,
      experienceLevel: payloadSnapshot.experienceLevel,
      inferredTags: payloadSnapshot.inferredTags,
      personalityTraits: payloadSnapshot.personalityTraits || [],
      constraints: constraints || payloadSnapshot.constraints || null,
    };

    setSkillState('saving');
    try {
      await updateProfileApi(payload);
      const savedSnapshot = { ...payloadSnapshot, constraints: payload.constraints };
      setProfileSnapshot(savedSnapshot);
      return savedSnapshot;
    } catch (error) {
      console.error('SkillContext.persistProfile error, continuing without saved state:', error);
      return payloadSnapshot;
    } finally {
      setSkillState('ready');
    }
  };

  const update = () => {
    // TODO: Call updateProfile(skills) to persist approved skills to backend.
    // TODO: Mark AI-inferred skills vs. user-edited skills in future.
    console.info('SkillContext.update placeholder invoked');
  };

  const fetch = () => {
    // TODO: Call getSkills() to hydrate the dashboard with an existing profile.
    // TODO: Use this on app load / dashboard entry.
    console.info('SkillContext.fetch placeholder invoked');
  };

  return (
    <SkillContext.Provider
      value={{
        skillState,
        technicalSkills,
        softSkills,
        inferredInterests,
        experienceLevel,
        inferredTags,
        personalityTraits,
        profileSnapshot,
        extract,
        persistProfile,
        update,
        fetch,
      }}
    >
      {children}
    </SkillContext.Provider>
  );
};

export const useSkill = () => useContext(SkillContext);
