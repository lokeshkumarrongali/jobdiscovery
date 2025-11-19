import express from 'express';
import { getDashboardSummary } from '../controllers/dashboard.controller.js';

const router = express.Router();

// Dashboard routes (scaffolding only).
//
// These endpoints provide a unified view over the full guidance pipeline:
// Onboarding -> Skills -> Roles -> Roadmap -> Jobs.
//
// GET /api/dashboard/summary
// - In the future, this will aggregate data from multiple collections and
//   services using a dedicated aggregator utility.
router.get('/summary', getDashboardSummary);

export default router;

//
