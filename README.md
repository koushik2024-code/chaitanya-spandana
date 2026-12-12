# Chaitanya Spandana — Official Website

Official web platform for **Chaitanya Spandana (CS)**, the service-oriented student club of **Chaitanya Bharathi Institute of Technology (Autonomous), Hyderabad** (Established 30th August 2022).

## Features
- **Public Editorial Platform**: Home, About Us, 6 Core Initiatives (UN SDG aligned), Projects & Field Reports (all 43 events with individual `/projects/[slug]` detail pages), Impact & Financial Transparency, Events & AY 2026–27 Calendar, Authentic 124-Photo Gallery, Governance & Team (AY 2024–27), Get Involved, and Contact Us.
- **Authentic Source Data**: All statistics, dates, leadership rosters, financials, and 124 field photographs are extracted directly from the official 20-slide presentation and 33 accessible Google Drive/Docs event reports.
- **Supabase Backend & Admin Console (`/admin`)**: PostgreSQL schema with Row Level Security (RLS), role-based permissions (`admin`, `editor`, `viewer`), and management modules for Schools, Orphanages, Old-Age Homes, Projects, Initiatives, Events, Volunteers, Gallery, and Team.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Deployment**: Vercel

## Local Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your Supabase project credentials:
   ```bash
   cp .env.example .env.local
   ```
3. Run the database migration in Supabase SQL Editor:
   - Execute `supabase/migrations/001_initial_schema.sql`
   - Create a public/authenticated storage bucket named `event-media` in Supabase Storage.
   - Insert your admin user's UUID into `public.profiles` with `role = 'admin'`.
4. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment on Vercel
1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables.
4. Deploy.
