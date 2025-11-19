import crypto from 'crypto';
import Onboarding from '../models/Onboarding.js';
import { getInitialQuestion, getNextQuestion, isFlowCompleted } from '../utils/questionFlow.js';

export const startOnboarding = async (req, res, next) => {
  try {
    const sessionId = crypto.randomUUID();

    const initialQuestion = getInitialQuestion();

    const onboarding = await Onboarding.create({
      userId: null,
      sessionId,
      conversationState: 'active',
      responses: [],
      currentQuestion: initialQuestion,
      completed: false,
    });

    res.status(201).json({
      message: 'Onboarding started',
      sessionId: onboarding.sessionId,
      currentQuestion: onboarding.currentQuestion,
      conversationState: onboarding.conversationState,
      completed: onboarding.completed,
    });
  } catch (error) {
    next(error);
  }
};

export const processAnswer = async (req, res, next) => {
  try {
    const { sessionId, answer } = req.body || {};

    if (!sessionId || !answer) {
      return res.status(400).json({ message: 'sessionId and answer are required' });
    }

    const onboarding = await Onboarding.findOne({ sessionId });

    if (!onboarding) {
      return res.status(404).json({ message: 'Onboarding session not found' });
    }

    const currentQuestion = onboarding.currentQuestion || getNextQuestion(onboarding.responses);

    if (!currentQuestion) {
      onboarding.completed = true;
      onboarding.conversationState = 'completed';
      onboarding.currentQuestion = null;
      await onboarding.save();

      return res.status(200).json({
        message: 'Onboarding already completed',
        sessionId: onboarding.sessionId,
        currentQuestion: null,
        conversationState: onboarding.conversationState,
        completed: onboarding.completed,
        responses: onboarding.responses,
      });
    }

    onboarding.responses.push({
      questionId: currentQuestion.id,
      questionText: currentQuestion.text,
      answer,
    });

    const flowCompleted = isFlowCompleted(onboarding.responses);
    const nextQuestion = flowCompleted ? null : getNextQuestion(onboarding.responses);

    onboarding.currentQuestion = nextQuestion;
    onboarding.completed = flowCompleted;
    onboarding.conversationState = flowCompleted ? 'completed' : 'active';

    await onboarding.save();

    res.status(200).json({
      message: 'Answer processed',
      sessionId: onboarding.sessionId,
      currentQuestion: onboarding.currentQuestion,
      conversationState: onboarding.conversationState,
      completed: onboarding.completed,
      responses: onboarding.responses,
    });
  } catch (error) {
    next(error);
  }
};

export const getOnboardingProgress = async (req, res, next) => {
  try {
    const { sessionId } = req.query;

    if (!sessionId) {
      return res.status(400).json({ message: 'sessionId is required' });
    }

    const onboarding = await Onboarding.findOne({ sessionId });

    if (!onboarding) {
      return res.status(404).json({ message: 'Onboarding session not found' });
    }

    res.status(200).json({
      message: 'Progress fetched',
      sessionId: onboarding.sessionId,
      currentQuestion: onboarding.currentQuestion,
      conversationState: onboarding.conversationState,
      completed: onboarding.completed,
      responses: onboarding.responses,
    });
  } catch (error) {
    next(error);
  }
};

export const resetOnboarding = async (req, res, next) => {
  try {
    const { sessionId } = req.body || {};

    if (!sessionId) {
      return res.status(400).json({ message: 'sessionId is required' });
    }

    const onboarding = await Onboarding.findOne({ sessionId });

    if (!onboarding) {
      return res.status(404).json({ message: 'Onboarding session not found' });
    }

    onboarding.responses = [];
    onboarding.currentQuestion = getInitialQuestion();
    onboarding.completed = false;
    onboarding.conversationState = 'active';

    await onboarding.save();

    res.status(200).json({
      message: 'Onboarding reset',
      sessionId: onboarding.sessionId,
      currentQuestion: onboarding.currentQuestion,
      conversationState: onboarding.conversationState,
      completed: onboarding.completed,
      responses: onboarding.responses,
    });
  } catch (error) {
    next(error);
  }
};
