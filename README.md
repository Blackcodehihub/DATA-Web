# D.A.T.A. — Dalaguete Adventure and Tourism Assistant

*Discover. Explore. Experience.*

A modern editorial tourism web application for **Dalaguete, Cebu, Philippines**, built with **JavaScript**, **React.js**, **Tailwind CSS**, **Supabase (Auth, PostgreSQL, Storage)**, and **Leaflet + OpenStreetMap**.

## Tech Stack

- **JavaScript (ESNext)** — Application logic and interactive workflows
- **React.js + Vite + React Router** — Modular pages and reusable UI components
- **Tailwind CSS** — Responsive design system anchored in Forest Green (`#123B32`), Emerald Green (`#24745C`), Soft Mint (`#E7F0E9`), Warm Cream (`#F7F5EF`), and Muted Gold (`#D99B54`)
- **Supabase + PostgreSQL** — Authentication, database tables (`profiles`, `destinations`, `reviews`, `favorites`, `itineraries`, `itinerary_items`, `challenge_checkins`), and Storage buckets (`avatars`, `review-photos`, `destinations`)
- **Leaflet + OpenStreetMap** — Interactive destination map with custom category markers, popups, search suggestions, geolocation, and itinerary route previews

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run locally (works immediately in Demo Mode):**
   ```bash
   npm run dev
   ```
   Without Supabase keys, the app runs seamlessly in **Local Demo Mode** with client-side persistence (`localStorage`) so you can test every page and feature immediately.

3. **Connect Supabase (PostgreSQL + Auth + Storage):**
   - Copy `.env.example` to `.env` and add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
   - Open your Supabase SQL Editor and run [`supabase/schema.sql`](./supabase/schema.sql) followed by [`supabase/seed.sql`](./supabase/seed.sql).
   - Restart `npm run dev` — the app automatically switches to live Supabase Auth, PostgreSQL queries, and Storage uploads.
