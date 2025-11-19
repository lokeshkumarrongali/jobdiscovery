// placeholder route file for jobs
import express from 'express';
import {
  getJobMatches,
  saveJob,
  getSavedJobs,
  applyToJob,
} from '../controllers/jobs.controller.js';

const router = express.Router();

// Job Matching & Opportunities routes (scaffolding only).
//
// These endpoints form the final step of the guidance pipeline:
// Skills -> Role -> Roadmap -> Jobs.
// The actual job matching, scoring, and external integrations will be
// implemented later using utils/jobMatcher.js and partner APIs.

// GET /api/jobs/match
// - Return a list of recommended jobs based on the user’s selectedRole,
//   skills, preferences, and constraints.
router.get('/match', getJobMatches);

// POST /api/jobs/save
// - Save a job to the user’s Saved Jobs list.
router.post('/save', saveJob);

// GET /api/jobs/saved
// - Fetch the user’s saved/applied jobs.
router.get('/saved', getSavedJobs);

// POST /api/jobs/apply
// - Record the user’s intent to apply to a job.
router.post('/apply', applyToJob);

export default router;
