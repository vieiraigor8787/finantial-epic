# Stack Decision

## Recommendation

Default recommendation for this SaaS:

- Frontend: Next.js
- UI: React, Tailwind CSS, shadcn/ui
- Backend: Next.js route handlers and server actions
- Database: Supabase Postgres
- Auth: Supabase Auth
- ORM: Drizzle ORM
- Validation: Zod
- Hosting: Vercel for web, Supabase for database/auth/storage

## Why Next.js First

Next.js is the better fit for this product than Astro because the app is dashboard-heavy, authenticated, and CRUD-oriented.

It gives us:

- Server actions for forms and mutations
- Route handlers for API endpoints
- Mature integration with auth flows
- Easier protected dashboards
- Strong ecosystem for admin-style SaaS products

Astro is excellent for content sites and marketing pages, but for a logged-in financial dashboard it would add complexity unless we split the project into separate apps.

## Free-Tier Backend Options

### Primary option: Supabase + Drizzle

Best overall free option for this project.

- Postgres database included
- Built-in authentication
- Row level security support
- Storage if we later upload spreadsheets or receipts
- Great with Next.js
- Drizzle keeps schema in TypeScript and is lighter than Prisma

Why Drizzle over Prisma here:

- Lower overhead for a small SaaS starting from zero
- Better fit when we want simple SQL-like control
- Faster iteration in lightweight projects

### Strong alternative: Supabase + Prisma

Use this if you prefer Prisma's developer experience and schema style.

- Great DX
- Mature migrations
- Excellent TypeScript types

Tradeoff:

- Heavier toolchain than Drizzle
- Less lean for an MVP

### Alternative for maximum portability: Neon + Prisma + Better Auth

Use this if we want less coupling to one platform.

- Neon free Postgres
- Prisma as ORM
- Better Auth or Auth.js for auth

Tradeoff:

- More pieces to wire together
- More setup than Supabase

## Final Recommendation

For phase 1, build with:

- Next.js
- Supabase
- Drizzle ORM
- Supabase Auth
- Vercel

This is the fastest path to a free, modern, scalable MVP.
