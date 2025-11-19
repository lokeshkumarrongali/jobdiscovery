import express from 'express';
import {
  generateRoleRecommendations,
  getRecommendedRoles,
  selectRole,
} from '../controllers/role.controller.js';

const router = express.Router();

// Role Recommendation Engine routes (scaffolding only).
//
// These endpoints define the contract between the frontend and backend for
// role recommendations. The actual AI and rule-based logic will be plugged in
// later inside the controller and utils/roleMatcher.js.

// POST /api/roles/recommend
// - Entry point for generating role recommendations based on the user’s
//   extracted skills, interests, experience level, and constraints.
// - Flow (future):
//     1) Read userId and/or explicit skill profile from req.body.
//     2) Fetch the canonical SkillProfile if only userId is provided.
//     3) Call the role matching / AI layer to compute scores and reasoning.
//     4) Save the RoleRecommendation document and return it to the client.
router.post('/recommend', generateRoleRecommendations);

// GET /api/roles/recommendations
// - Fetch the latest saved recommendations for the authenticated user.
// - Useful when reloading the dashboard or revisiting the module without
//   regenerating everything.
router.get('/recommendations', getRecommendedRoles);

// POST /api/roles/select
// - Capture the final role selection from the user. This will later drive
//   roadmap generation (Part 5) and job recommendation flows.
router.post('/select', selectRole);

export default router;
