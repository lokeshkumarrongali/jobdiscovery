// Global shape definitions (plain JS, not TypeScript).
//
// These objects document the intended structure of core domain models across
// the system. They are not enforced types, but serve as a shared contract
// between backend modules and (eventually) frontend types.

export const SkillProfileShape = {
  // userId: String (ObjectId as string)
  // technicalSkills: [String]
  // softSkills: [String]
  // interests: [String]
  // experienceLevel: 'beginner' | 'intermediate' | 'advanced'
  // inferredTags: [String] // e.g., ['customer-facing', 'retail']
};

export const RoleRecommendationShape = {
  // userId: String
  // recommendedRoles: [
  //   {
  //     roleName: String,
  //     category: String,
  //     fitScore: Number,
  //     fitBucket: 'Best Fit' | 'Good Fit' | 'Stretch',
  //     reasoning: String,
  //     matchedSkills: [String],
  //     missingSkills: [String],
  //   },
  // ]
  // selectedRole: String
};

export const RoadmapShape = {
  // userId: String
  // selectedRole: String
  // weeks: [
  //   {
  //     weekNumber: Number,
  //     title: String,
  //     modules: [String],
  //     tasks: [String | { title: String, type?: String }],
  //     resources: [String | { label: String, url: String }],
  //     milestones: [String],
  //   },
  // ]
};

export const JobShape = {
  // jobId: String
  // title: String
  // company: String
  // location: String
  // salaryRange: { min: Number, max: Number, currency: String }
  // category: String
  // requiredSkills: [String]
  // preferredSkills: [String]
  // shiftType: String
  // experienceRequired: String
  // applicationLink: String
};

export const DashboardSummaryShape = {
  // userId: String
  // profile: {
  //   totalSkills: Number,
  //   topSkills: [String],
  // }
  // role: {
  //   selectedRole: String,
  // }
  // roadmap: {
  //   totalWeeks: Number,
  //   completedWeeks: Number,
  //   progressPercent: Number,
  // }
  // jobs: {
  //   recommendedCount: Number,
  //   savedJobsCount: Number,
  //   appliedJobsCount: Number,
  // }
};

//
