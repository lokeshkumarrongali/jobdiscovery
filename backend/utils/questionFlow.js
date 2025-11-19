const BASE_QUESTIONS = [
  {
    id: 'role-target',
    text: 'What kind of role are you aiming for next?',
  },
  {
    id: 'experience-years',
    text: 'Roughly how many years of experience do you have?',
  },
  {
    id: 'skills-focus',
    text: 'Which skills or areas would you most like to improve right now?',
  },
];

export const getInitialQuestion = () => {
  return BASE_QUESTIONS[0];
};

export const getNextQuestion = (responses) => {
  if (!responses || responses.length === 0) {
    return getInitialQuestion();
  }

  const answeredIds = new Set(responses.map((r) => r.questionId));
  const remaining = BASE_QUESTIONS.find((q) => !answeredIds.has(q.id));

  if (!remaining) {
    return null;
  }

  return remaining;
};

export const isFlowCompleted = (responses) => {
  if (!responses) return false;
  return responses.length >= BASE_QUESTIONS.length;
};
