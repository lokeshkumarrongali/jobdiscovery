import mongoose from 'mongoose';

// SavedJob model (structure-only).
//
// Tracks the relationship between a user and a job posting for purposes of:
// - "saved" jobs: bookmarked to review later.
// - "applied" jobs: application intent recorded via the portal.
//
// Fields:
// - userId: Reference to the user who saved/applied to the job.
// - jobId: Reference to the Job document.
// - status: "saved" | "applied" | other states later (e.g., "shortlisted").
// - savedAt: Timestamp when the user saved the job.
// - appliedAt: Timestamp when the user applied.
//
// In future, this collection will power the Saved Jobs UI and analytics on
// user engagement with job opportunities.

const savedJobSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
    },
    status: {
      type: String,
      // e.g. 'saved', 'applied'. Validation rules can be added later.
    },
    savedAt: {
      type: Date,
    },
    appliedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const SavedJob = mongoose.model('SavedJob', savedJobSchema);

export default SavedJob;

//
