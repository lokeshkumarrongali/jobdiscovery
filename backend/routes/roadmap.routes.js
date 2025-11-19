// placeholder route file for roadmap
import express from 'express';
import {
  generateRoadmap,
  getRoadmap,
  updateRoadmap,
} from '../controllers/roadmap.controller.js';

const router = express.Router();

// Roadmap Generator routes (scaffolding only).
//
// These endpoints turn a user’s selectedRole into a structured, job-ready
// learning roadmap. The heavy lifting will be done later using AI + rules in
// the roadmapBuilder utility and related services.

// POST /api/roadmap/generate
// - Connects directly to the output of the Role Recommendation module.
// - Expects userId and selectedRole (in future: also skill gaps) and returns
//   a week-by-week roadmap.
router.post('/generate', generateRoadmap);

// GET /api/roadmap/get
// - Fetch the last saved roadmap for the authenticated user.
// - Allows resuming progress and visualizing current week and completion.
router.get('/get', getRoadmap);

// POST /api/roadmap/update
// - Accepts a modified roadmap payload so users can personalize their plan or
//   mark progress.
router.post('/update', updateRoadmap);

export default router;
