# Deployment Notes (Placeholder)

## Backend (Node.js + Express)

- Recommended targets: Render, Railway, or similar Node hosting.
- Start command:
  - `npm install`
  - `npm run start`
- Environment variables (see `backend/.env.example`):
  - `MONGO_URI`
  - `PORT`
  - `OPENAI_API_KEY`
  - `JWT_SECRET`
- CORS:
  - Backend currently uses `cors()` with default settings.
  - For production, restrict `origin` to the deployed frontend domain.
- MongoDB:
  - Use MongoDB Atlas connection string in `MONGO_URI`.

## Frontend (React + Vite + Tailwind)

- Recommended targets: Netlify, Vercel, or similar static hosting.
- Build command: `npm run build`
- Preview command (local): `npm run preview`
- Environment variables:
  - `VITE_API_BASE_URL` pointing to the backend `/api` root.

## Local Development Proxy

- During local dev, set `VITE_API_BASE_URL` to `http://localhost:5000/api`.
- Vite dev server will call the backend directly via this base URL.

## Future Deployment Steps (to be defined)

- Configure CI pipeline (GitHub Actions) to:
  - install deps,
  - run tests (later),
  - build frontend,
  - deploy backend + frontend.
- Add monitoring for AI mentor and job matching endpoints.

# Deployment Notes
