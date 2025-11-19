// AI logging middleware (placeholder).
//
// Purpose:
// - Capture user questions and AI mentor responses for debugging,
//   observability, and future analytics.
// - In production, logs should be anonymized/pseudonymized where needed.
//
// For now this middleware only logs to the console; later it can persist to
// the AiLogs collection.

export const aiLogging = (req, res, next) => {
  // TODO: In the future, write structured logs (userId, path, payload) to AiLogs.
  if (req.path.startsWith('/api/ai')) {
    // Very lightweight console log for development.
    console.info('[AI_LOG]', {
      method: req.method,
      path: req.path,
    });
  }

  next();
};

//
