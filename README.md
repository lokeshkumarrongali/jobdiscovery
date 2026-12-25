# Job Discovery — Career Guidance Portal

A full-stack career guidance portal with modules for onboarding, skills, role suggestions, roadmaps, job matching and a mentor interface. Several supporting documents still identify parts of the project as scaffolded.

## Features

- Guided onboarding and skill extraction UI
- Role and roadmap views
- Job matching, recommendation and dashboard routes
- AI mentor/agent controller and helper modules
- API contracts and system-flow documentation

## Technology

React, Vite, React Router, Tailwind CSS, Axios; Node.js, Express, MongoDB/Mongoose, Helmet and Morgan.

## Getting started

```sh
git clone https://github.com/lokeshkumarrongali/jobdiscovery.git
cd jobdiscovery
cd backend
npm install
cp .env.example .env
# Configure your own MongoDB URI and other required variables
npm run dev
```

The backend template lists `MONGO_URI`, `PORT`, `OPENAI_API_KEY` and `JWT_SECRET`. Default backend port is 5000. In another terminal, from the root run `cd frontend`, `npm install`, then `npm run dev`. Configure the frontend API target using available project settings. Keep keys server-side.

## Project structure

- `backend/routes/`, `controllers/`, `models/` — API and data modules
- `backend/utils/` — matching, roadmap and AI helpers
- `frontend/src/pages/` — onboarding, skills, roles, roadmap, jobs and dashboard
- `frontend/src/context/` and `services/` — state and APIs
- `backend/docs/apiContracts.md`, `DEPLOYMENT_NOTES.md`, `ONE_PAGER.md` — design notes

## Notes

Prototype/scaffold: route groups are present, but integration, external AI availability, validation and deployment need independent testing. Do not assume production-grade matching or live job listings.
