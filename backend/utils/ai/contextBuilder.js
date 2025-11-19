// AI context builder (placeholder).
//
// This utility will assemble a rich context object for the AI mentor, pulling
// data from multiple modules:
// - Onboarding
// - Skills (SkillProfile)
// - Roles (RoleRecommendation / selectedRole)
// - Roadmap
// - Jobs (Job, SavedJob)
// - UserPreferences
//
// Example target context shape (comment-only):
//
//   {
//     user: {
//       id,
//       name?,
//       languagePreference?,
//     },
//     skills: SkillProfileShape,
//     role: RoleRecommendationShape (selectedRole + fits),
//     roadmap: RoadmapShape,
//     jobs: {
//       recommended: JobShape[],
//       saved: [...],
//       applied: [...],
//     },
//     preferences: {
//       language,
//       preferredSkillPath,
//       jobFilters,
//       accessibility,
//     },
//   }
//
// The askMentor controller will eventually call a function such as:
//   buildContext(userId) -> contextObject
// and pass that into the LLM as part of the prompt or tool call.

//
