# System Flow (Placeholder)

```text
Onboarding
   |
   v
Skill Extraction (SkillProfile)
   |
   v
Role Recommendation (selectedRole + alternatives)
   |
   v
Roadmap Generator (6–12 week plan)
   |
   v
Job Matching & Opportunities
   |
   v
Dashboard (Unified View)
```

- **Onboarding → Skills**
  - Free-text answers are processed into a normalized SkillProfile.

- **Skills → Roles**
  - SkillProfile + interests + constraints feed the Role Recommendation Engine.

- **Roles → Roadmap**
  - The selectedRole drives a personalized learning roadmap.

- **Roadmap → Jobs**
  - Roadmap completion and selectedRole inform job recommendations.

- **All → Dashboard**
  - A single screen aggregates progress and key stats from each module.

TODO:
- Add more detailed diagrams (sequence diagrams, state charts).
- Document how constraints (location, salary, shifts) propagate through flow.

# System Flow
