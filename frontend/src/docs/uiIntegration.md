# UI Integration Notes (Placeholder)

## Page flow

1. **Home**
2. **Onboarding** (`/onboarding`)
3. **Skill Extraction** (`/skills`)
4. **Role Recommendation** (`/roles`)
5. **Roadmap** (`/roadmap`)
6. **Jobs** (`/jobs`)
7. **Dashboard** (`/dashboard`)

## Context dependencies

- `OnboardingContext` wraps the entire app and provides onboarding answers.
- `SkillContext` stores the SkillProfile inferred from onboarding.
- `RoleContext` manages recommendedRoles and selectedRole.
- `RoadmapContext` manages the generated roadmap.
- `JobContext` stores jobMatches and savedJobs.
- `DashboardContext` will aggregate a summary snapshot for the Dashboard.

## Future AI integration points

- **Skill Extraction:**
  - LLMs to parse free-text onboarding responses into SkillProfileShape.

- **Role Recommendation:**
  - Hybrid rules + AI model to map skills to job families and roles.

- **Roadmap Generation:**
  - AI-generated weekly breakdown tailored to selectedRole and skill gaps.

- **Job Matching:**
  - AI scoring to rank jobs by fit and generate simple reasoning.

- **Dashboard:**
  - Optional analytics or AI-generated insights (e.g., nudges, tips).

TODO:
- Add diagrams showing which contexts are required by which pages.
- Define loading/empty/error states for each widget.

# UI Integration Notes
