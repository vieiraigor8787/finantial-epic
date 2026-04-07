# Next Phase Setup

## What is already scaffolded

- Next.js app structure with App Router
- Main dashboard shell
- Initial finance mock data
- Drizzle schema
- Supabase client entrypoint
- Environment template

## What still depends on Node.js

Run these commands after Node.js is installed and available in the terminal:

```powershell
npm install
npm run dev
```

## Suggested immediate sequence

1. Create Supabase project
2. Fill `.env.example` values into `.env.local`
3. Install dependencies
4. Run the app locally
5. Generate first Drizzle migration

## First database evolution

After the environment is configured:

```powershell
npm run db:generate
npm run db:push
```

## Next implementation targets

- Add login and protected routes
- Build transactions CRUD
- Build categories CRUD
- Build month aggregation queries
- Replace mock data with real queries
