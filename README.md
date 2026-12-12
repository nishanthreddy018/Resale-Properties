# Resale Properties — setup & deploy
1. `npm i`, copy `.env.example` to `.env`; fill DATABASE_URL (Supabase/Neon), AUTH_SECRET, admin seed creds.
2. `npx prisma migrate dev --name init && npx prisma db seed`
3. `npm run dev` — admin: SEED_ADMIN_EMAIL; user: user@test.com / User@12345
## Vercel
Push to GitHub, import in Vercel, add every `.env` var (DATABASE_URL = pooled string, DIRECT_URL = direct string), deploy.
Then run `npx prisma migrate deploy && npx prisma db seed` once against the production DB. Change seeded passwords immediately.
## Before real traffic
Replace lib/rate-limit.ts with Upstash Redis; add Cloudinary/UploadThing for uploads; use a distinct AUTH_SECRET per environment.
