# Buzzin KMS

Real-time physical key tracking for multi-property operators. Staff carry NFC
cards, keys carry NFC fobs, and gate readers make an authoritative grant/deny
decision on every checkout — backed by an immutable audit trail.

This repo is the admin dashboard: a Next.js app on top of Supabase/Postgres.

> **Status: work in progress.** The UI shell and the database schema are in
> place. Authentication (a VMS → Supabase bridge), row-level tenant isolation,
> and the data API are still being built, so the API routes currently return
> `501`. See the roadmap below.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS
- Supabase (Postgres, Auth, RLS)

## Getting started

You'll need Node 20+ and Docker (for the local Supabase stack). The Supabase CLI
comes in as a dev dependency, so `npm install` is enough.

```bash
npm install

# start the local Supabase stack (Postgres + Studio)
npm run supabase:start

# set up env, then paste the URL + keys printed by supabase start
cp .env.local.example .env.local

# apply the schema
npm run db:reset

# run the app
npm run dev
```

The dashboard runs at http://localhost:3000.

## Project structure

```
app/
  (dashboard)/     dashboard pages: status, keys, users, logs, reports, alerts
  api/             route handlers (data routes + VMS auth)
components/         shared UI — sidebar, topbar, cards
lib/
  supabase/        browser / server / service-role clients
  auth/            VMS → Supabase bridge + per-request auth context
  types.ts         shared types
supabase/
  migrations/      database schema
middleware.ts      route guard (session refresh + auth redirects)
```

## Data model

Postgres, built around storing facts rather than presentation. A key row doesn't
store who holds it or for how long — that's derived from the append-only `events`
log. Every property-scoped table carries `vms_property_id`, which row-level
security uses to keep each property's data isolated.

Tables: `properties` (a local mirror of the external VMS), `keys`, `key_users`,
`key_user_cards`, `authorisations`, and `events`.

## Roadmap

- [x] Dashboard UI shell
- [x] Database schema
- [ ] VMS → Supabase auth bridge + sign-in
- [ ] Row-level security (tenant isolation)
- [ ] Wire the data routes to Supabase
- [ ] Gate-decision API for reader devices

## Notes

- Secrets live in `.env.local` (git-ignored); `.env.local.example` lists the
  variables you need.
- The service-role Supabase key bypasses RLS and is server-only — never expose it
  to the browser.
