# MERN Guidance Portal (Scaffold)

## Project Overview

> Placeholder: A MERN-based guidance portal for blue/grey-collar and early-career users, guiding them from onboarding to skills, roles, roadmap, jobs, and an AI mentor.

## Features (Planned)

- Conversational onboarding (placeholder).
- Skill extraction & profile builder (scaffolded).
- Role recommendation engine (scaffolded).
- Job-ready roadmap generator (scaffolded).
- Job matching & opportunities (scaffolded).
- Unified dashboard & progress overview.
- Unified AI mentor (architecture only, no AI logic yet).

## Architecture Diagram (Placeholder)

```text
Frontend (React + Vite + Tailwind)
  |-- Pages: Onboarding, Skills, Roles, Roadmap, Jobs, Dashboard
  |-- Context: Onboarding, Skill, Role, Roadmap, Job, Dashboard, Mentor
  |-- Services: API clients for each backend module
  |-- Components: Reusable widgets per domain

Backend (Node.js + Express + MongoDB)
  |-- Controllers: onboarding, skill, role, roadmap, jobs, dashboard, aiMentor
  |-- Routes: /api/onboarding, /api/skill, /api/roles, /api/roadmap, /api/jobs, /api/dashboard, /api/ai
  |-- Models: User, SkillProfile, RoleRecommendation, Roadmap, Job, SavedJob, etc.
  |-- Utils: roleMatcher, roadmapBuilder, jobMatcher, dashboardAggregator, ai/*
  |-- Middleware: auth, error handling, aiLogging
```

## Folder Structure (High Level)

- `backend/`
  - `controllers/`
  - `routes/`
  - `models/`
  - `middleware/`
  - `utils/`
  - `types/`
  - `docs/`
- `frontend/`
  - `src/pages/`
  - `src/context/`
  - `src/components/`
  - `src/services/`
  - `src/types/`
  - `src/docs/`

## API Endpoints (Scaffold)

- Onboarding: `/api/onboarding/...`
- Skills: `/api/skill/...`
- Roles: `/api/roles/...`
- Roadmap: `/api/roadmap/...`
- Jobs: `/api/jobs/...`
- Dashboard: `/api/dashboard/summary`
- AI Mentor: `/api/ai/ask`, `/api/ai/function-call`, `/api/ai/context/:userId`

See `backend/docs/apiContracts.md` for more details.

## How to Run Locally (Placeholder)

1. **Backend**
   - `cd backend`
   - `cp .env.example .env` and fill values.
   - `npm install`
   - `npm run dev`

2. **Frontend**
   - `cd frontend`
   - `npm install`
   - Set `VITE_API_BASE_URL=http://localhost:5000/api` in `.env.local` (optional).
   - `npm run dev`

## Deployment Steps (Placeholder)

- Backend: deploy to Render/Railway using `npm run start`.
- Frontend: deploy to Netlify/Vercel using `npm run build`.
- Configure environment variables and CORS as described in `DEPLOYMENT_NOTES.md`.

## Demo Video (Placeholder)

- TODO: Link to demo video once recorded.

## One-Page PDF Summary (Placeholder)

- TODO: Export `ONE_PAGER.md` to PDF and link here.

## Team Members (Placeholder)

- TODO: List team members, roles, and contact details.

# MERN Guidance Portal
