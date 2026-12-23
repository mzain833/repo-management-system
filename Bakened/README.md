# ImpactHub Backend

Node.js + Express + MongoDB/Mongoose backend based on the supplied Saylani ImpactHub challenge.

## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
2. `npm install`
3. `npm run dev`

## Main API groups
- `/api/auth`
- `/api/users`
- `/api/projects`
- `/api/applications`
- `/api/tasks`
- `/api/comments`
- `/api/notifications`
- `/api/dashboard`
- `/api/admin`
- `/api/upload`

## Roles
`student`, `manager`, `admin`

JWT: `Authorization: Bearer <token>`
