# ImpactHub Deployment Guide

## Architecture
- **Frontend**: Vite + React → deploy on **Vercel**
- **Backend**: Express + Socket.IO + MongoDB → deploy on **Render / Railway / Fly.io** (not Vercel serverless — Socket.IO needs a long-lived Node process)

## Backend env (production)
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=<long-random-string>
PORT=5000
CLIENT_URL=https://your-frontend.vercel.app
```

## Frontend env (Vercel)
```
VITE_API_URL=https://your-backend.onrender.com/api
VITE_SOCKET_URL=https://your-backend.onrender.com
```

## Vercel steps
1. Import `mzain833/impact` repository.
2. **Root Directory**: `frontend`
3. Framework Preset: Vite
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Add env vars above.
7. Deploy.

`frontend/vercel.json` already rewrites all routes to `index.html` for SPA routing.

## Backend steps (Render example)
1. New Web Service from same repo.
2. Root Directory: `Bakened`
3. Build: `npm install`
4. Start: `npm start`
5. Set env vars; set `CLIENT_URL` to your Vercel URL.

## Admin user
Create an admin in MongoDB after first deploy:
```js
// In mongosh or Atlas
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```
Or register normally then promote via database.

## CORS & Socket.IO
Backend already uses `CLIENT_URL` for CORS and Socket.IO origin. Keep production frontend URL exact (no trailing slash mismatch issues — set without trailing slash).
