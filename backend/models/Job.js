import mongoose from 'mongoose';

// Job model (structure-focused, minimal logic).
//
// Represents a single job opportunity in the system. In the future, these
// records may be populated from:
// - seed data curated by the team,
// - periodic imports from partner platforms,
// - or real-time queries to external job APIs (synced into this collection).
//
// Fields (placeholder design):
// - title: Job title shown to the candidate.
// - company: Employer name.
// - location: City/area (e.g., "Bangalore", "Remote").
// - salaryRange: { min, max, currency } for approximate monthly/annual pay.
// - category: High-level job family (Retail, Delivery, Customer Support,
//             Technician, Back Office, etc.).
// - requiredSkills: Minimal set of must-have skills.
// - preferredSkills: Nice-to-have skills that can boost matchScore later.
// - shiftType: e.g. "day", "night", "rotational".
// - experienceRequired: Simple text or level ("fresher", "0-1 years").
// - applicationLink: URL or deep link to the apply flow.
//
// These fields will be used later by the jobMatcher utility and AI engine to
// compute matchScore and reasoning for each user.

const salaryRangeSchema = new mongoose.Schema(
  {
    min: { type: Number },
    max: { type: Number },
    currency: { type: String },
  },
  { _id: false }
);

const jobSchema = new mongoose.Schema(
  {
    title: { type: String },
    company: { type: String },
    location: { type: String },
    salaryRange: salaryRangeSchema,
    category: { type: String },
    requiredSkills: [{ type: String }],
    preferredSkills: [{ type: String }],
    shiftType: { type: String },
    experienceRequired: { type: String },
    applicationLink: { type: String },
  },
  {
    timestamps: true,
  }
);

const Job = mongoose.model('Job', jobSchema);

export default Job;

//
