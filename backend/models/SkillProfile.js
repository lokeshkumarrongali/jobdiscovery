// SkillProfile model placeholder
//
// This model will represent the normalized skill snapshot for a user,
// derived from conversational onboarding answers and any future inputs
// such as uploaded CVs or manual edits in the dashboard.
//
// Suggested fields for the future Mongoose schema:
// - userId: reference to the primary User document.
// - technicalSkills: array of canonical technical skill names
//   (e.g., ["React", "Node.js", "Excel"]).
// - softSkills: array of soft skill labels
//   (e.g., ["Communication", "Teamwork", "Problem solving"]).
// - interests: array capturing themes or domains the user is drawn to
//   (e.g., ["Web development", "Retail", "Design"]).
// - experienceLevel: a single normalized string such as
//   "beginner", "intermediate", or "advanced" based on AI inference.
// - inferredTags: array of machine-friendly tags used by role/roadmap
//   engines (e.g., ["frontend", "customer-facing", "entry-level"]).
//
// Implementation notes (to be done later):
// - Replace this placeholder with an actual Mongoose schema.
// - Enforce canonical values via enums or reference collections when
//   integrating with skill taxonomies.
// - Consider storing source metadata for each skill (onboarding, CV,
//   manual) so AI modules can reason about confidence levels.
