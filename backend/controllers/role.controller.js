const EXPERIENCE_ORDER = { beginner: 0, intermediate: 1, advanced: 2 };

const EducationLevels = ['10th', '12th', 'Graduate', 'Other'];
const EDUCATION_ORDER = EducationLevels.reduce((acc, level, index) => ({ ...acc, [level.toLowerCase()]: index }), {});

const ROLES_CATALOG = [
  {
    roleName: 'Customer Support Executive',
    category: 'Customer Service',
    matchingTags: ['customer-facing', 'communication', 'teamwork'],
    requiredSkills: ['Communication'],
    locations: ['Bangalore', 'Remote'],
    shift: 'day',
    remote: true,
    heavyLifting: false,
    minimumExperience: 'beginner',
    salaryRange: { min: 12000, max: 22000 },
    educationLevel: '10th',
  },
  {
    roleName: 'Retail Associate',
    category: 'Retail',
    matchingTags: ['customer-facing', 'teamwork'],
    requiredSkills: ['Customer support'],
    locations: ['Hyderabad', 'Pune'],
    shift: 'day',
    remote: false,
    heavyLifting: true,
    minimumExperience: 'beginner',
    salaryRange: { min: 10000, max: 18000 },
    educationLevel: '10th',
  },
  {
    roleName: 'Data Analyst (Insights)',
    category: 'Data & Analytics',
    matchingTags: ['data', 'sql', 'analysis', 'backend'],
    requiredSkills: ['SQL'],
    locations: ['Remote', 'Bangalore'],
    shift: 'day',
    remote: true,
    heavyLifting: false,
    minimumExperience: 'intermediate',
    salaryRange: { min: 22000, max: 35000 },
    educationLevel: 'Graduate',
  },
  {
    roleName: 'Field Sales Representative',
    category: 'Sales',
    matchingTags: ['customer-facing', 'communication'],
    requiredSkills: ['Teamwork'],
    locations: ['Any'],
    shift: 'flexible',
    remote: false,
    heavyLifting: false,
    minimumExperience: 'beginner',
    salaryRange: { min: 15000, max: 28000 },
    educationLevel: '12th',
  },
  {
    roleName: 'Frontend Associate',
    category: 'Technology',
    matchingTags: ['frontend', 'javascript', 'react'],
    requiredSkills: ['React', 'JavaScript'],
    locations: ['Remote', 'Bangalore'],
    shift: 'day',
    remote: true,
    heavyLifting: false,
    minimumExperience: 'intermediate',
    salaryRange: { min: 28000, max: 45000 },
    educationLevel: 'Graduate',
  },
];

const bucketFromScore = (score) => {
  if (score >= 0.8) {
    return 'Best Fit';
  }
  if (score >= 0.6) {
    return 'Good Fit';
  }
  return 'Stretch';
};

export const generateRoleRecommendations = (req, res) => {
  const {
    userId = 'demo-user',
    technicalSkills = [],
    softSkills = [],
    interests = [],
    experienceLevel = 'beginner',
    inferredTags = [],
    constraints: incomingConstraints = {},
  } = req.body || {};

  const constraints = {
    preferredLocation: 'Any',
    educationLevel: 'Any',
    salaryRange: { min: 0, max: 0 },
    shiftPreference: 'flexible',
    mobilityConstraints: [],
    ...incomingConstraints,
  };

  const derivedTags = new Set([
    ...technicalSkills.map((skill) => skill.toLowerCase()),
    ...softSkills.map((skill) => skill.toLowerCase()),
    ...interests.map((interest) => interest.toLowerCase()),
    ...inferredTags.map((tag) => tag.toLowerCase()),
  ]);

  const experienceRank = EXPERIENCE_ORDER[experienceLevel] ?? 0;

  const matchesLocation = (role) => {
    if (constraints.preferredLocation === 'Any') {
      return true;
    }
    if (constraints.preferredLocation === 'Remote' && role.remote) {
      return true;
    }
    return role.locations?.includes(constraints.preferredLocation) || role.locations?.includes('Any');
  };

  const respectsMobility = (role) => {
    if (!constraints.mobilityConstraints?.includes('no-heavy-lifting')) {
      return true;
    }
    return !role.heavyLifting;
  };

  const matchesSalary = (role) => {
    const { salaryRange } = constraints;
    if (!salaryRange || !role.salaryRange) {
      return true;
    }
    if (salaryRange.min > 0 && role.salaryRange.max < salaryRange.min) {
      return false;
    }
    if (salaryRange.max > 0 && role.salaryRange.min > salaryRange.max) {
      return false;
    }
    return true;
  };

  const matchesEducation = (role) => {
    const preferred = (constraints.educationLevel || 'Any').toLowerCase();
    if (preferred === 'any' || !role.educationLevel) {
      return true;
    }
    const userRank = EDUCATION_ORDER[preferred] ?? 0;
    const roleRank = EDUCATION_ORDER[(role.educationLevel || '').toLowerCase()] ?? 0;
    return userRank >= roleRank;
  };

  const scoredRoles = ROLES_CATALOG.map((role) => {
    const tagMatches = role.matchingTags.filter((tag) => derivedTags.has(tag.toLowerCase()));

    const matchedSkills = role.requiredSkills.filter((skill) =>
      derivedTags.has(skill.toLowerCase())
    );

    const missingSkills = role.requiredSkills.filter((skill) => !matchedSkills.includes(skill));

    let score = Math.min(1, 0.2 + tagMatches.length * 0.18 + matchedSkills.length * 0.12);

    const roleExperienceRank = EXPERIENCE_ORDER[role.minimumExperience] ?? 0;
    const experienceGap = Math.max(0, roleExperienceRank - experienceRank);
    score -= experienceGap * 0.15;

    if (
      constraints.shiftPreference !== 'flexible' &&
      role.shift !== 'flexible' &&
      role.shift !== constraints.shiftPreference
    ) {
      score -= 0.1;
    }

    const salaryLimit = constraints.salaryRange || { min: 0, max: 0 };
    if (salaryLimit.min > 0 && role.salaryRange?.max) {
      if (role.salaryRange.max < salaryLimit.min) {
        score -= 0.2;
      }
    }
    if (salaryLimit.max > 0 && role.salaryRange?.min) {
      if (role.salaryRange.min > salaryLimit.max) {
        score -= 0.1;
      }
    }

    const educationPref = (constraints.educationLevel || 'Any').toLowerCase();
    if (educationPref !== 'any' && role.educationLevel) {
      const userRank = EDUCATION_ORDER[educationPref] ?? 0;
      const requiredRank = EDUCATION_ORDER[(role.educationLevel || '').toLowerCase()] ?? 0;
      if (userRank < requiredRank) {
        score -= 0.15;
      }
    }

    score = Math.max(0, Math.min(1, score));

    const constraintSummaryParts = [];
    if (constraints.preferredLocation && constraints.preferredLocation !== 'Any') {
      constraintSummaryParts.push(`Prefers ${constraints.preferredLocation}`);
    }
    if (constraints.shiftPreference && constraints.shiftPreference !== 'flexible') {
      constraintSummaryParts.push(`${constraints.shiftPreference} shift`);
    }
    if (constraints.mobilityConstraints?.length) {
      constraintSummaryParts.push('Mobility constraints: ' + constraints.mobilityConstraints.join(', '));
    }
    if (constraints.salaryRange?.min > 0 || constraints.salaryRange?.max > 0) {
      constraintSummaryParts.push(
        `Salary: ₹${constraints.salaryRange.min || 0} - ₹${constraints.salaryRange.max || '∞'}`
      );
    }
    if (constraints.educationLevel && constraints.educationLevel !== 'Any') {
      constraintSummaryParts.push(`Education: ${constraints.educationLevel}`);
    }

    return {
      ...role,
      fitScore: Math.ceil(score * 100) / 100,
      fitBucket: bucketFromScore(score),
      reasoning:
        tagMatches.length > 0
          ? `You mentioned ${tagMatches.slice(0, 2).join(' and ')}, so this role is a natural next step.`
          : 'This role builds on general customer-facing and teamwork strengths you shared.',
      matchedSkills,
      missingSkills,
      constraintsSummary: constraintSummaryParts.join(' • ') || 'No special constraints',
    };
  });

  const filteredRoles = scoredRoles.filter((role) => matchesLocation(role) && respectsMobility(role));

  const roles = filteredRoles.length ? filteredRoles : scoredRoles;

  res.status(200).json({
    summary: {
      userId,
      source: 'skill-payload',
      constraintsApplied: Boolean(incomingConstraints && Object.keys(incomingConstraints).length),
    },
    roles,
  });
};

export const getRecommendedRoles = (req, res) => {
  // Purpose:
  // - In the full implementation, this endpoint will fetch previously
  //   generated and persisted role recommendations for the current user
  //   (e.g., from the RoleRecommendation collection).
  // - For now, it simply returns static dummy data so the frontend can
  //   develop the display components and flow.
  //
  // Input:
  // - userId will typically come from authentication middleware (e.g.,
  //   req.user.id). During early prototyping, it might be read from
  //   a query parameter or left out altogether.
  //
  // Output:
  // - The shape will mirror generateRoleRecommendations, but this data is
  //   expected to have been saved in the database earlier.

  res.status(200).json({
    message: 'Fetch recommended roles placeholder',
    data: {
      userId: 'demo-user',
      roles: [
        {
          roleName: 'Customer Support Executive (placeholder)',
          category: 'Customer Service',
          fitScore: 0.9,
          fitBucket: 'Best Fit',
          reasoning: 'Previously generated placeholder recommendation.',
        },
      ],
      selectedRole: null,
    },
  });
};

export const selectRole = (req, res) => {
  // Purpose:
  // - Capture the final role choice made by the user after reviewing the
  //   recommendations. This is the bridge between the recommendation engine
  //   and downstream modules such as roadmap generation and job matching.
  //
  // Expected input shape (later implementation):
  // - req.body = {
  //     userId: "abc123",           // ideally from auth middleware
  //     roleName: "Customer Support Executive",
  //   }
  //
  // Future behavior:
  // - Validate that the submitted roleName exists in the recommended list for
  //   the user (to prevent arbitrary/invalid selections).
  // - Persist the selection into the RoleRecommendation document for that
  //   user, updating the selectedRole field and timestamp.
  // - Optionally trigger downstream workflows:
  //     * Generate a personalized learning roadmap for the chosen role.
  //     * Fetch or prioritize job recommendations aligned with this role.
  //
  // Output:
  // - For now we only acknowledge the selection in a simple response. Later,
  //   we may return the full updated RoleRecommendation record.

  const { roleName } = req.body || {};

  res.status(200).json({
    message: 'Select role placeholder',
    selectedRole: roleName || 'Unknown (placeholder)',
  });
};
