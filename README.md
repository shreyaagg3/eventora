# EVENTORA — Every Moment, Beautifully Planned.

Welcome! This is the complete working **Eventora V1** website built from your Eventora Business & Website Blueprint PDF using **React + Vite**.

It runs right away in **Local Demo Mode** (data saves automatically in your browser's `localStorage` — no database setup needed to try every feature!). When you're ready to go live with real users, `supabase/schema.sql` contains all 15 database tables ready for Supabase.

## How to Run Locally (Beginner Steps)

1. Open this folder (`eventora`) in VS Code or a terminal.
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local link printed in the terminal (usually `http://localhost:5173`).

## Authentication & Private Registrations (V2 Upgrade)

- **Visitors & Public Users**: Can browse events, vendors, and Connect, and register for events — **they cannot see other people's registrations**.
- **Logged-in Members**: See **only their own** event registrations and QR passes (with Name, Member ID, Email & Ticket Code).
- **Website Owner / Admin Console**: Click **Owner Login** (or **Sign In → Owner**) to unlock all registrations, check-in toggles, and college/vendor verification queues:
  - Demo Email: `owner@eventora.in`
  - Demo Passcode: `eventora2026` *(change this or switch to Supabase Auth before deploying publicly!)*
- **Database Privacy**: [schema.sql](supabase/schema.sql) enforces strict PostgreSQL **Row Level Security (RLS)** on `registrations`, `enquiries`, `sponsorship_applications`, `family_events`, `payments`, and `notifications`.

## What You Can Test Right Now

- **Home**: Premium ivory/gold/charcoal design matching your PDF, ecosystem overview, featured events & signature tools.
- **Explore Events**: Filter by city, category, free/paid, online/offline, or keyword. Click any event to view its schedule and register for an **instant QR Check-in Pass**.
- **For Students**: Saved favourites, MY QR Passes, follow colleges & organiser-issued certificates.
- **For Colleges & Organisers**: Publish a live event (appears immediately in Explore Events!) or post a sponsorship package.
- **For Families**: Live **Eventora Invites** digital card customiser (4 themes) with one-click **WhatsApp share**, RSVP guest list, interactive checklist & budget tracker.
- **Vendor Hub**: Browse 10 service categories, list a new business for free, and send customer enquiries.
- **Eventora Connect**: Find Sponsors, Company Opportunities, Find Vendors & Find Collaborators — companies can submit sponsorship proposals and colleges can accept/reject them in the Dashboard!
- **All 7 Dashboards**: Click the role badge in the top-right corner (`Student` / `College` / `Family` / `Organiser` / `Vendor` / `Company` / `Admin`) to test every user perspective.
- **Pricing, About & Contact**: Complete freemium plan table, 20-week roadmap, DPDP privacy notes & pilot enquiry form.

## How to Put Eventora Online (Free Hosting)

1. **GitHub**: Create a free account at https://github.com and upload this folder to a new repository.
2. **Vercel**: Sign in to https://vercel.com with GitHub, click **Add New Project**, select your `eventora` repo, and click **Deploy**.
3. **Supabase (Real Database & Login)**:
   - Create a free project at https://supabase.com
   - Open **SQL Editor → New Query**, paste `supabase/schema.sql`, and click **Run**
   - Copy `.env.example` to `.env` and add your Project URL & anon key
   - Run `npm install @supabase/supabase-js` and wire the calls inside `src/context/EventoraContext.jsx`

## Folder Structure

- `public/images/` — Editorial photography
- `src/index.css` — Design system (colors, typography, buttons, cards, responsive layout)
- `src/data/seedData.js` — Sample events, colleges, vendors, sponsorships & pricing plans (easy to edit!)
- `src/context/EventoraContext.jsx` — App state, actions & browser saving
- `src/components/` — Navbar, Footer, EventCard, EventDetailModal, TicketModal (QR), AuthModal, Toast
- `src/pages/` — All 11 website pages
- `supabase/schema.sql` — Ready-to-run PostgreSQL database schema for all 15 tables
