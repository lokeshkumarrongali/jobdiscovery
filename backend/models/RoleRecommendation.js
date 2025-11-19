import mongoose from 'mongoose';

// RoleRecommendation schema (structure only, no business logic).
//
// This collection will store the output of the Role Recommendation Engine
// for each user. It sits between the SkillProfile (inputs) and other
// downstream modules like Roadmap and JobRecommendation.
//
// Fields:
// - userId: Reference to the User or Profile document (stored as ObjectId).
// - recommendedRoles: Array of role objects produced by the engine.
//     * roleName: Canonical name of the suggested job role.
//     * category: Optional high-level job family (e.g., "Customer Service").
//     * fitScore: Numeric score representing overall fit.
//     * fitBucket: Text label such as "Best Fit", "Good Fit", "Stretch".
//     * reasoning: Human-readable explanation suitable for low-literacy users.
//     * matchedSkills: Skills that supported this recommendation.
//     * missingSkills: Skills that would strengthen the candidate for this role.
// - selectedRole: The role ultimately chosen by the user (if any).
// - createdAt / updatedAt: Timestamps used for versioning and audits.

const recommendedRoleSchema = new mongoose.Schema(
  {
    roleName: { type: String },
    category: { type: String },
    fitScore: { type: Number },
    fitBucket: { type: String },
    reasoning: { type: String },
    matchedSkills: [{ type: String }],
    missingSkills: [{ type: String }],
  },
  { _id: false }
);

const roleRecommendationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    recommendedRoles: [recommendedRoleSchema],
    selectedRole: {
      // This will store the canonical roleName of the chosen role.
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const RoleRecommendation = mongoose.model(
  'RoleRecommendation',
  roleRecommendationSchema
);

export default RoleRecommendation;

//
