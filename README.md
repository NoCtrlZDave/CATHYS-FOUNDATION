# Cathys Empowerment Foundation Website

Full-stack web application for Cathys Empowerment Foundation (nonprofit). Built per cath.md.

## Stack
- **Client:** React (Vite, JS), Tailwind CSS v4, React Router, React Hook Form + Zod, TanStack Query, Axios, Lucide, Sonner, Recharts, Motion
- **Server:** Node.js, Express, MongoDB/Mongoose, JWT auth, bcrypt, Zod validation, Helmet, rate limiting

## Structure
- client/ - public website + admin dashboard UI
- server/ - REST API
- cath.md - master project reference (source of truth)

## Setup

### 1) Server
`ash
cd server
cp .env.example .env   # then edit values
npm run dev
`
Create the first admin (only works when no admin exists):
`ash
curl -X POST http://localhost:5000/api/auth/seed -H "Content-Type: application/json" -d "{\"name\":\"Admin\",\"email\":\"admin@cathysfoundation.org\",\"password\":\"ChangeMe123!\"}"
`

### 2) Client
`ash
cd client
npm run dev
`
Client runs on http://localhost:5173 and proxies /api to http://localhost:5000.

## Key API routes
- POST /api/applications - programme application
- POST /api/volunteers - volunteer registration
- POST /api/donations/initiate - donation intent (no fake payment success)
- POST /api/partnerships - partnership request
- POST /api/events/register - event registration
- POST /api/contact - contact message
- POST /api/auth/login - admin login
- GET /api/stats - admin dashboard stats (auth)

## Notes / Before going live
- Set real MONGO_URI, JWT_SECRET, CLIENT_ORIGIN.
- Integrate a real payment provider and verify webhooks before accepting live donations.
- Publish official phone/email/address/social links in client/src/data/siteData.js.
- Publish real beneficiary stories/photos only with consent.
- Replace representative Unsplash images with foundation-owned media.
- Add programme/event CMS CRUD endpoints if admins need to edit content without code changes.
