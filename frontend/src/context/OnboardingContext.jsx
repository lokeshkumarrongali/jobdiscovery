import { createContext, useContext, useState } from 'react';
import { startOnboarding as startOnboardingApi, sendAnswer as sendAnswerApi, resetOnboarding as resetOnboardingApi } from '../services/onboardingApi';

const defaultConstraints = {
  preferredLocation: 'Any',
  educationLevel: 'Any',
  salaryRange: { min: 0, max: 0 },
  shiftPreference: 'flexible',
  mobilityConstraints: [],
};

const cloneConstraints = () => ({
  ...defaultConstraints,
  salaryRange: { ...defaultConstraints.salaryRange },
  mobilityConstraints: [...defaultConstraints.mobilityConstraints],
});

const OnboardingContext = createContext({
  onboardingState: 'idle',
  currentQuestion: null,
  answers: [],
  sessionId: null,
  constraints: defaultConstraints,
  startOnboarding: () => {},
  sendAnswer: () => {},
  resetOnboarding: () => {},
  updateConstraints: () => {},
  toggleMobilityConstraint: () => {},
});

export const OnboardingProvider = ({ children }) => {
  const [onboardingState, setOnboardingState] = useState('idle');
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [constraints, setConstraints] = useState(cloneConstraints);

  const updateConstraints = (partial) => {
    setConstraints((prev) => ({
      ...prev,
      ...partial,
      salaryRange: {
        ...prev.salaryRange,
        ...(partial.salaryRange || {}),
      },
    }));
  };

  const toggleMobilityConstraint = (value) => {
    setConstraints((prev) => {
      const current = prev.mobilityConstraints || [];
      const exists = current.includes(value);
      const updated = exists ? current.filter((item) => item !== value) : [...current, value];
      return { ...prev, mobilityConstraints: updated };
    });
  };
  const startOnboarding = async () => {
    // Frontend entry point: ask backend to start a new onboarding session.
    setOnboardingState('active');
    setAnswers([]);
    setCurrentQuestion(null);
    setConstraints(cloneConstraints());

    try {
      const response = await startOnboardingApi();
      const data = response?.data || {};
      setSessionId(data.sessionId || null);
      setCurrentQuestion(data.currentQuestion || null);
      setOnboardingState(data.conversationState || 'active');
    } catch (error) {
      console.error('OnboardingContext.startOnboarding error (using local-only state):', error);
      setSessionId(null);
      setCurrentQuestion(null);
      setOnboardingState('active');
    }
  };

  const sendAnswer = async (value) => {
    if (!value) {
      return;
    }

    // If there is no active backend session, just append locally so SkillExtraction still works.
    if (!sessionId) {
      setAnswers((prev) => [
        ...prev,
        {
          id: `${(currentQuestion && currentQuestion.id) || 'q'}-${prev.length + 1}`,
          question: currentQuestion?.text || '',
          answer: value,
        },
      ]);
      setCurrentQuestion(null);
      setOnboardingState('completed');
      return;
    }

    try {
      const response = await sendAnswerApi(sessionId, value);
      const data = response?.data || {};

      const mappedAnswers = Array.isArray(data.responses)
        ? data.responses.map((r, index) => ({
            id: r.questionId || `q${index + 1}`,
            question: r.questionText || '',
            answer: r.answer,
          }))
        : [];

      setAnswers(mappedAnswers);
      setCurrentQuestion(data.currentQuestion || null);
      setOnboardingState(data.conversationState || (data.completed ? 'completed' : 'active'));
    } catch (error) {
      console.error('OnboardingContext.sendAnswer error, keeping local copy only:', error);
      setAnswers((prev) => [
        ...prev,
        {
          id: `${(currentQuestion && currentQuestion.id) || 'q'}-${prev.length + 1}`,
          question: currentQuestion?.text || '',
          answer: value,
        },
      ]);
      setCurrentQuestion(null);
      setOnboardingState('completed');
    }
  };

  const resetOnboarding = async () => {
    setOnboardingState('idle');
    setCurrentQuestion(null);
    setAnswers([]);
    setConstraints(cloneConstraints());

    if (!sessionId) {
      return;
    }

    try {
      const response = await resetOnboardingApi(sessionId);
      const data = response?.data || {};
      setCurrentQuestion(data.currentQuestion || null);
      setOnboardingState(data.conversationState || 'active');
    } catch (error) {
      console.error('OnboardingContext.resetOnboarding error:', error);
    }
  };

  return (
    <OnboardingContext.Provider
      value={{
        onboardingState,
        currentQuestion,
        answers,
        sessionId,
        constraints,
        updateConstraints,
        toggleMobilityConstraint,
        startOnboarding,
        sendAnswer,
        resetOnboarding,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => useContext(OnboardingContext);
