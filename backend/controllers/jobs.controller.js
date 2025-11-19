export const getJobMatches = (req, res) => {
  // Expected input sources (future implementation):
  // - userId from auth middleware (preferred) OR
  // - query/body containing:
  //     * selectedRole,
  //     * skills / tags (from SkillProfile),
  //     * constraints: { location, salaryRange, educationLevel, shiftPreference }.
  //
  // Future matching behavior:
  // - Fetch potential jobs from:
  //     * internal Job collection, and/or
  //     * external job APIs / partner feeds.
  // - Filter jobs by hard constraints first (location, salary band, shift).
  // - Use jobMatcher (utils/jobMatcher.js) + AI to compute a matchScore and a
  //   simple reasoning string per job.
  // - Bucket jobs into categories for the UI:
  //     * High Match
  //     * Medium Match
  //     * Low Match
  // - Sort jobs primarily by matchScore, then by recency or relevance.
  //
  // Output JSON shape (target contract for frontend):
  // - 200 OK with something like:
  //     {
  //       jobs: [
  //         {
  //           jobId,
  //           title,
  //           company,
  //           location,
  //           salaryRange: { min, max, currency },
  //           category,
  //           matchScore: 0.87,
  //           matchBucket: "High",
  //           reasoning: "Your customer-facing experience aligns with this role.",
  //         },
  //       ],
  //     }
  //
  // For now, no DB or AI is called. We just return a static placeholder list
  // to allow frontend integration.

  res.status(200).json({
    message: 'Job matches placeholder',
    jobs: [
      {
        jobId: 'job-1',
        title: 'Customer Support Executive (placeholder)',
        company: 'Acme Support Services',
        location: 'Bangalore',
        salaryRange: { min: 15000, max: 22000, currency: 'INR' },
        category: 'Customer Support',
        matchScore: 0.9,
        matchBucket: 'High',
        reasoning:
          'Placeholder: your customer-facing skills and communication match this role.',
      },
      {
        jobId: 'job-2',
        title: 'Retail Associate (placeholder)',
        company: 'Neighborhood Mart',
        location: 'Nearby City',
        salaryRange: { min: 12000, max: 18000, currency: 'INR' },
        category: 'Retail',
        matchScore: 0.7,
        matchBucket: 'Medium',
        reasoning:
          'Placeholder: experience like “worked in shop” maps to retail operations.',
      },
    ],
  });
};

export const saveJob = (req, res) => {
  // Purpose:
  // - Save a job to the user’s "Saved Jobs" list for later viewing.
  //
  // Expected input (future):
  // - req.body = {
  //     userId,   // usually from auth
  //     jobId,
  //   }
  //
  // Future behavior:
  // - Validate that jobId refers to a valid Job document.
  // - Upsert into SavedJob collection:
  //     * if an entry exists, update status to "saved" and refresh savedAt;
  //     * otherwise, create a new SavedJob entry.
  // - Optionally log this for personalization / analytics.

  const { jobId } = req.body || {};

  res.status(200).json({
    message: 'Save job placeholder',
    jobId: jobId || 'unknown-job',
    status: 'saved',
  });
};

export const getSavedJobs = (req, res) => {
  // Purpose:
  // - Retrieve the user’s saved and/or applied jobs for display in the
  //   dashboard or Jobs page.
  //
  // Future behavior:
  // - Query the SavedJob collection by userId.
  // - Optionally populate basic Job fields for quick rendering.
  // - Support sorting by date (savedAt/appliedAt) or category.
  //
  // Output (future):
  // - {
  //     saved: [...],
  //     applied: [...],
  //   }

  res.status(200).json({
    message: 'Get saved jobs placeholder',
    saved: [
      {
        jobId: 'job-1',
        status: 'saved',
        savedAt: new Date().toISOString(),
      },
    ],
  });
};

export const applyToJob = (req, res) => {
  // Purpose:
  // - Capture the user’s intent to apply to a job.
  //
  // Expected input (future):
  // - req.body = {
  //     userId,
  //     jobId,
  //   }
  //
  // Future behavior:
  // - Validate jobId and userId.
  // - Record an application event in SavedJob (status="applied", appliedAt).
  // - Optionally integrate with:
  //     * external Apply APIs,
  //     * WhatsApp-based workflows,
  //     * employer ATS systems.
  //
  // For now, we just echo back the jobId and userId (if provided).

  const { userId, jobId } = req.body || {};

  res.status(200).json({
    message: 'Apply to job placeholder',
    userId: userId || 'demo-user',
    jobId: jobId || 'unknown-job',
    status: 'applied (placeholder)',
  });
};

