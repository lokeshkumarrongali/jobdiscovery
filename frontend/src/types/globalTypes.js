// Frontend mirror of core domain shapes (plain JS object docs).
//
// These are not runtime-validated types; they serve as documentation and
// shared understanding between components, contexts, and backend contracts.

export const SkillProfileShape = {
  // technicalSkills: string[]
  // softSkills: string[]
  // interests: string[]
  // experienceLevel: 'beginner' | 'intermediate' | 'advanced'
  // inferredTags: string[]
};

export const RoleRecommendationShape = {
  // selectedRole: string
  // recommendedRoles: Array<{
  //   roleName: string;
  //   category?: string;
  //   fitScore?: number;
  //   fitBucket?: 'Best Fit' | 'Good Fit' | 'Stretch';
  //   reasoning?: string;
  // }>
};

export const RoadmapShape = {
  // selectedRole: string
  // weeks: Array<{
  //   weekNumber: number;
  //   title: string;
  //   modules?: string[];
  //   tasks?: Array<string | { title: string; type?: string }>;
  // }>
};

export const JobShape = {
  // jobId: string
  // title: string
  // company: string
  // location: string
  // salary?: string
  // matchScore?: number
  // matchBucket?: 'High' | 'Medium' | 'Low'
};

export const DashboardSummaryShape = {
  // userId: string
  // profile: {
  //   totalSkills: number;
  //   topSkills: string[];
  // };
  // role: {
  //   selectedRole: string;
  // };
  // roadmap: {
  //   totalWeeks: number;
  //   completedWeeks: number;
  //   progressPercent: number;
  // };
  // jobs: {
  //   recommendedCount: number;
  //   savedJobsCount: number;
  //   appliedJobsCount: number;
  // };
};

//
