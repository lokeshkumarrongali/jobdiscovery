export const askMentor = (req, res) => {
  // Expected input (future implementation):
  // - req.body = {
  //     userId: string,
  //     question: string,
  //   }
  //
  // Unified AI mentor responsibilities (later):
  // - Read the user’s natural language question ("What should I learn next?",
  //   "Suggest jobs in my area", "How do I reach my goal role?").
  // - Build a rich context object using the ai/contextBuilder utility:
  //     * onboarding responses,
  //     * SkillProfile (skills, interests, experience level),
  //     * selectedRole and alternative roles,
  //     * roadmap (current week, completion),
  //     * job matches and saved jobs,
  //     * user preferences (language, filters, accessibility).
  // - Pass that context + question to an LLM with tools/function calling
  //   enabled so it can decide when to:
  //     * refresh roadmap,
  //     * fetch new job matches,
  //     * update user preferences or goals,
  //     * or simply answer with guidance.
  //
  // Answer types (future):
  // - "Guidance" answers: conversational coaching, explanations.
  // - "Action" answers: when the mentor decides to modify roadmap, fetch
  //   jobs, or update goals via function calls.
  //
  // Security & privacy notes (later):
  // - Ensure only the authenticated user’s data is loaded.
  // - Strip sensitive fields from the context before sending to the LLM.

  const { question = 'What should I do next?' } = req.body || {};

  res.status(200).json({
    message: 'AI Mentor response placeholder',
    echoQuestion: question,
    reply:
      'This is a placeholder mentor response. In the real system, the AI will look at your skills, chosen role, roadmap, and saved jobs before answering.',
  });
};

export const mentorFunctionCall = (req, res) => {
  // Purpose:
  // - Provide a backend-facing endpoint that the LLM function-calling layer
  //   can use to trigger specific actions in the system.
  //
  // Expected input (future implementation):
  // - req.body = {
  //     userId,
  //     intent: 'update-goals' | 'refresh-roadmap' | 'fetch-jobs' | 'other',
  //     payload: { ... }, // intent-specific data
  //   }
  //
  // Examples of future behavior:
  // - intent = 'refresh-roadmap'
  //     * Call the roadmap generation controller/service.
  // - intent = 'fetch-jobs'
  //     * Call the job matching controller to refresh job matches.
  // - intent = 'update-goals'
  //     * Update UserPreferences with new preferredSkillPath or filters.
  //
  // The ai/functionMapper utility will later help translate between:
  // - high-level function names requested by the AI assistant, and
  // - concrete backend actions / controller calls.

  const { intent = 'unknown', payload = {} } = req.body || {};

  res.status(200).json({
    message: 'Mentor function call placeholder',
    intent,
    payloadEcho: payload,
  });
};

export const getMentorContext = (req, res) => {
  // Purpose:
  // - Expose a debug/utility endpoint to inspect the context that will be
  //   sent to the AI mentor for a given user. This is useful for development
  //   and demos, but should be locked down in production.
  //
  // Input:
  // - userId via req.params.userId.
  //
  // Future behavior:
  // - Delegate to ai/contextBuilder to assemble a full context object.
  // - Possibly return a redacted version of the context for client-side
  //   inspection.

  const { userId } = req.params;

  res.status(200).json({
    message: 'AI mentor context placeholder',
    userId,
    context: {
      // Only dummy data for now; real implementation will hydrate from DB.
      skills: ['Communication (placeholder)'],
      selectedRole: 'Customer Support Executive (placeholder)',
      roadmapSummary: {
        totalWeeks: 8,
        completedWeeks: 2,
      },
      jobsPreview: ['Customer Support Executive (placeholder job)'],
    },
  });
};

//
