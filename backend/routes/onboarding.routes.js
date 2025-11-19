// Conversational onboarding routes placeholder
import express from 'express';
import {
  startOnboarding,
  processAnswer,
  getOnboardingProgress,
  resetOnboarding,
} from '../controllers/onboarding.controller.js';

const router = express.Router();

router.post('/start', startOnboarding);
router.post('/answer', processAnswer);
router.get('/progress', getOnboardingProgress);
router.post('/reset', resetOnboarding);

export default router;
