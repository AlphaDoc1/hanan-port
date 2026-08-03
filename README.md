# Peerzada Abdul Hanan Portfolio

Dark cinematic portfolio and admin CMS for Peerzada Abdul Hanan, built with React, TypeScript, Tailwind, Framer Motion, and Supabase.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS v3
- Framer Motion
- React Router v6
- react-masonry-css
- Supabase Auth, Postgres, and Storage
- Vercel deployment

## Routes

- `/` Home
- `/work` Portfolio archive
- `/work/:slug` Case study
- `/about` About page
- `/contact` Contact form
- `/admin` Admin login
- `/admin/dashboard` Protected dashboard
- `/admin/projects/new` Create project
- `/admin/projects/:id` Edit project

## Local Setup

1. Install dependencies:
   `npm install`
2. Copy `.env.example` values into a local `.env` file.
3. Start the app:
   `npm run dev`

## Required Environment Variables

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Without these variables, the public site still renders with seeded fallback content, but admin CRUD actions require a live Supabase project.

## Supabase

Run the SQL migration inside `supabase/migrations/` against your Supabase project to create:

- `clients`
- `projects`
- `project_media`
- `messages`
- storage buckets `project-images` and `project-videos`
- RLS policies and grants
- initial seed content for the real client list and portfolio projects

## Verification

- `npm run check`
- `npm run test`
- `npm run build`

## Deployment

The repository includes `vercel.json` for SPA routing support. Deploy the Vite app to Vercel and set the same `VITE_SUPABASE_*` environment variables in the Vercel project settings.
