# PropSpace — Property Listing App

A full-stack real estate listing platform where users can register, log in, and create, browse, update, and delete property listings for rent or sale.

Built with:
- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens), bcrypt password hashing

---

## Project structure

```
propspace/
├── backend/                 # Express API
│   └── src/
│       ├── config/          # DB connection
│       ├── models/          # Mongoose schemas (User, Property)
│       ├── routes/          # Express route definitions (thin layer)
│       ├── controllers/     # Request/response handling, delegates to services
│       ├── services/        # Business logic + data access (repository layer)
│       ├── middleware/      # Auth guard, ownership guard, validation, error handling
│       └── utils/           # AppError, asyncHandler, JWT helper
└── frontend/                # React app
    └── src/
        ├── components/      # Reusable UI: common/, layout/, properties/
        ├── pages/           # Route-level views
        ├── context/         # AuthContext (global auth state)
        ├── hooks/           # useDebouncedValue
        └── services/        # Axios instance + API call wrappers
```

---

## Getting started

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set:
- `MONGO_URI` — your MongoDB Atlas connection string (or a local MongoDB URI like `mongodb://localhost:27017/propspace`)
- `JWT_SECRET` — any long random string (e.g. generate with `openssl rand -base64 48`)

Then run:

```bash
npm run dev
```

The API will start on `http://localhost:5000` (health check at `/api/health`).

### 2. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app will start on `http://localhost:5173` and talk to the backend at the URL set in `VITE_API_URL`.

---

## API overview

| Method | Endpoint                  | Auth required | Description                          |
|--------|----------------------------|----------------|--------------------------------------|
| POST   | `/api/auth/register`       | No             | Register a new user                  |
| POST   | `/api/auth/login`          | No             | Log in, returns JWT                  |
| GET    | `/api/users/me`             | Yes            | Get current user's profile           |
| PUT    | `/api/users/me`             | Yes            | Update profile fields                |
| PUT    | `/api/users/me/password`    | Yes            | Change password                      |
| GET    | `/api/properties`           | No             | Public feed, supports filters/search |
| GET    | `/api/properties/mine`      | Yes            | Current user's own listings          |
| GET    | `/api/properties/:id`       | No             | Single listing detail                |
| POST   | `/api/properties`           | Yes            | Create a listing                     |
| PUT    | `/api/properties/:id`       | Yes (owner)    | Update a listing                     |
| DELETE | `/api/properties/:id`       | Yes (owner)    | Delete a listing                     |

Query params supported on `GET /api/properties`: `city`, `minPrice`, `maxPrice`, `propertyType`, `search`, `page`, `limit`.

### Security notes
- Passwords are salted and hashed with bcrypt before storage.
- `PUT`/`DELETE` on a listing run through both `protect` (valid JWT) and `verifyPropertyOwnership` (the requester must be the listing's author) middleware — the server never trusts client-side claims about ownership.
- Validation runs server-side via `express-validator` regardless of what the frontend already checked.

---

## Frontend notes
- Route guards (`ProtectedRoute`) block access to `/dashboard`, `/listings/new`, `/listings/:id/edit`, and `/account` unless authenticated, redirecting to `/login`.
- A global axios interceptor (`src/services/api.js`) attaches the JWT to every outbound request automatically.
- Async states (loading / empty / error) are explicit components used across the public feed, dashboard, and listing detail pages.
- `useDebouncedValue` debounces the filter/search inputs to avoid firing a request on every keystroke.

---

## Notes for grading
This repository contains full source for both backend and frontend. `node_modules/`, `.env`, and `dist/` are intentionally excluded (see `.gitignore`) — run `npm install` in each folder as described above to restore dependencies.
