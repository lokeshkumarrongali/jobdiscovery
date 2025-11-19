import express from 'express';
import {
  askMentor,
  mentorFunctionCall,
  getMentorContext,
} from '../controllers/aiMentor.controller.js';

const router = express.Router();

// Unified AI Mentor routes (scaffolding only).
//
// These endpoints expose a single AI assistant interface that can reason over
// the entire guidance pipeline: Onboarding -> Skills -> Roles -> Roadmap -> Jobs.

// POST /api/ai/ask
// - Primary entry point for user questions to the mentor.
// - Future behavior:
//     * Perform intent classification.
//     * Build context via ai/contextBuilder.
//     * Call LLM with tools/function calling.
router.post('/ask', askMentor);

// POST /api/ai/function-call
// - Target for AI-initiated actions when using function calling.
// - Will orchestrate calls into roadmap, jobs, or preference modules.
router.post('/function-call', mentorFunctionCall);

// GET /api/ai/context/:userId
// - Exposes the assembled AI context for a user (debug/demo only).
// - IMPORTANT: In production, ensure this is protected and possibly disabled.
router.get('/context/:userId', getMentorContext);

export default router;

//
