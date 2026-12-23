# ImpactHub Frontend

Responsive React + Vite frontend for the ImpactHub community platform. The UI follows `docs/ImpactHub_Frontend_UI_UX_Specification.txt` and keeps the existing backend API contracts.

## Frontend setup

```bash
cd frontend
npm ci
```

Copy `.env.example` to `.env` and adjust the API URLs when needed:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

## Backend setup

The Express/MongoDB backend is in `../Bakened` and has been kept unchanged. Create `Bakened/.env` locally with your own values (do not commit it):

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

Then install and start it from the backend folder:

```bash
cd ../Bakened
npm install
npm run dev
```

## Included frontend areas

- Public landing page and project discovery
- Authentication and role-aware student, manager and admin workspaces
- Project details, applications, task management and Kanban board
- Notifications, community leaderboard, analytics, reports and reviews
- Responsive navigation, mobile drawer, loading/empty/error states and motion

The project discovery endpoint currently supports search, category, location, status, skill and sorting. Date-range filtering is not implemented by the existing backend endpoint, so the UI does not pretend to apply it.
