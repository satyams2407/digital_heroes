# Golf Charity Subscription Platform

React + Express monorepo scaffold for the Golf Charity Subscription Platform PRD.

## Stack

- Frontend: React, Vite, TypeScript, React Router
- Backend: Node.js, Express, TypeScript
- Database: MongoDB
- Database GUI: MongoDB Compass
- Payments: Stripe Checkout + webhooks

## Project Structure

- `client/` React application
- `server/` Express API
- `supabase/` legacy SQL planning artifacts from the earlier draft

## Planned Product Modules

- Public marketing site
- Subscription and payment flow
- Score management with rolling last 5 scores
- Draw and prize engine
- Charity directory and contribution model
- Winner verification and payout tracking
- User dashboard
- Admin dashboard

## Local Setup

1. Install Node.js 20+ and npm, or use the local portable Node in `tools/`.
2. Start MongoDB locally and connect to it with MongoDB Compass.
3. Copy `.env.example` to `.env` and fill in credentials.
4. Install dependencies with `npm install`.
5. Run frontend with `npm run dev:client`.
6. Run backend with `npm run dev:server`.

## Notes

- The backend now targets MongoDB for persistence and uses in-memory fallback data when MongoDB is not configured.
- Current frontend pages are scaffolded with realistic domain models and seeded mock data.
- Auth currently uses a local demo/session flow while the backend persists profile data into MongoDB-ready services.

## Vercel Deployment

Deploy the frontend and backend as separate Vercel projects.

### Frontend project

- Root Directory: `client`
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

### Backend project

- Root Directory: `server`
- Framework Preset: `Other`
- Build Command: `npm run build`

For the backend, Vercel uses [server/src/index.ts](/E:/Golf Charity Subscription Platform/server/src/index.ts) as the serverless entrypoint.
Local development still uses [server/src/dev.ts](/E:/Golf Charity Subscription Platform/server/src/dev.ts).

### Backend environment variables

- `MONGODB_URI`
- `MONGODB_DB_NAME`
- `FRONTEND_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
