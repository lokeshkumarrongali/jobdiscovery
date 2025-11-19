# API Contracts (Placeholder)

> NOTE: These contracts are scaffolding only. Real schemas, auth details, and
> error formats will be added later.

## Onboarding API

- **POST** `/api/onboarding/placeholder`
  - **Request:**
    - Body: `{ userId?, answers: [...], context?: {...} }`
  - **Response:**
    - Placeholder conversation / state.
  - **TODO:** Document final onboarding conversation schema.

## Skills API

- **POST** `/api/skill/extract`
  - **Request:**
    - Body: skill extraction payload (see SkillProfileShape).
  - **Response:**
    - `{ message, data: SkillProfileShape-like }`

- **POST** `/api/skill/update-profile`
  - **Request:**
    - Body: normalized skills to persist.
  - **Response:**
    - Confirmation placeholder.

- **GET** `/api/skill/get`
  - **Response:**
    - `{ message, data: SkillProfileShape-like }`

## Roles API

- **POST** `/api/roles/recommend`
  - **Request:** `{ userId?, skillProfile?, constraints? }`
  - **Response:** `{ message, roles: RoleRecommendationShape.recommendedRoles }`

- **GET** `/api/roles/recommendations`
  - **Response:** `{ message, data: RoleRecommendationShape }`

- **POST** `/api/roles/select`
  - **Request:** `{ roleName, userId? }`
  - **Response:** `{ message, selectedRole }`

## Roadmap API

- **POST** `/api/roadmap/generate`
  - **Request:** `{ userId?, selectedRole }`
  - **Response:** `{ message, ...RoadmapShape }`

- **GET** `/api/roadmap/get`
  - **Response:** `{ message, data: RoadmapShape-like }`

- **POST** `/api/roadmap/update`
  - **Request:** partial or full RoadmapShape.
  - **Response:** echo/confirmation.

## Job API

- **GET** `/api/jobs/match`
  - **Response:** `{ message, jobs: JobShape[] }`

- **POST** `/api/jobs/save`
  - **Request:** `{ jobId, userId? }`
  - **Response:** confirmation placeholder.

- **GET** `/api/jobs/saved`
  - **Response:** `{ message, saved: [...] }`

- **POST** `/api/jobs/apply`
  - **Request:** `{ jobId, userId? }`
  - **Response:** confirmation placeholder.

## Dashboard API

- **GET** `/api/dashboard/summary`
  - **Response:** `{ message, ...DashboardSummaryShape }`

---

TODO:
- Add detailed JSON schemas for each request/response.
- Document error handling and auth requirements.

# API Contracts
