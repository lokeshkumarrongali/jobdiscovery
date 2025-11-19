import express from 'express';

import { extractSkills, updateProfileWithSkills, getUserSkills } from '../controllers/skill.controller.js';

const router = express.Router();

// POST /api/skill/extract
// - Triggered after the conversational onboarding flow has collected
//   enough answers to infer a first draft of the user profile.
// - Later, this will call into AI components to transform raw answers
//   into a structured set of skills, interests, experience level, and tags.
// - The resulting structure will be shown in the UI so users can review
//   and confirm before saving.
router.post('/extract', extractSkills);

// POST /api/skill/update-profile
// - Called once the user confirms or edits the inferred skills.
// - Will update the persistent profile document with normalized skills
//   so they can be reused by role recommendation, roadmap, and jobs modules.
router.post('/update-profile', updateProfileWithSkills);

// GET /api/skill/get
// - Returns the stored skill snapshot for the current user.
// - Downstream modules (e.g., role recommendations) will consume this
//   normalized skill profile instead of raw conversational text.
router.get('/get', getUserSkills);

export default router;
