# Deployment guide

## 1. Create the Supabase project

1. Sign up at [supabase.com](https://supabase.com) → **New project**. Choose a region close to your users (e.g. Mumbai/Singapore for India).
2. Note the database password.

## 2. Apply the schema

**Option A — SQL Editor (simplest):** open each file and run, in order:
1. `supabase/migrations/0001_init.sql`
2. `supabase/migrations/0002_seed.sql`

**Option B — Supabase CLI:**
```bash
npm i -g supabase
supabase login
supabase link --project-ref <your-ref>
supabase db push          # applies supabase/migrations
npm run db:types          # regenerate src/lib/supabase/database.types.ts
```

## 3. Environment variables

Copy `.env.local.example` → `.env.local` and fill from **Project Settings → API**:

| Variable | Where | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | API → Project URL | public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | API → anon/public key | public |
| `NEXT_PUBLIC_SITE_URL` | your domain | used for SEO + auth redirects |
| `SUPABASE_SERVICE_ROLE_KEY` | API → service_role | **server-only, secret** — never expose |

## 4. Creating the first admin

Self-signup is intentionally **not** exposed on the site. Create staff in the Supabase dashboard:

1. **Authentication → Users → Add user** (set email + password, mark email confirmed).
2. A `profiles` row is created automatically (trigger) with role `viewer`.
3. Promote it in **SQL Editor**:
   ```sql
   update public.profiles
   set role = 'admin', full_name = 'Your Name'
   where id = (select id from auth.users where email = 'you@example.com');
   ```
4. Sign in at `/admin/login`.

> Roles: `admin` (full access incl. user management), `editor` (content CRUD), `viewer` (no admin access).

## 5. Storage

Buckets `media`, `gallery`, `newsletters` are created by `0001_init.sql` (public read; only staff can upload/modify, enforced by storage policies). Configure max upload size / allowed MIME types in **Storage → Settings** as needed.

## 6. Deploy to Vercel

1. Push this folder to a Git repo and **Import** it in [Vercel](https://vercel.com).
2. Add the four env vars above in **Project → Settings → Environment Variables** (Production + Preview).
3. Add your Supabase project URL hostname is already allowed for `next/image` via `next.config.ts`.
4. In Supabase **Authentication → URL Configuration**, set the Site URL and add `https://your-domain/**` to redirect allow-list.
5. Deploy. Vercel auto-detects Next.js; no extra config needed.

> Any Node host works (Netlify, Fly, a VPS with `npm run build && npm run start`). Vercel is simplest for Next.js.

## 7. Payments (Donate)

The Donate page ships with a mailto placeholder. For real donations, integrate a provider:
- **Razorpay** (recommended in India) or **Stripe**.
- Add a Payment Button / Checkout, or a Server Action + webhook that records donations in a new `donations` table.
- Keep secret keys server-only (never `NEXT_PUBLIC_`).

## 8. Post-deploy checklist

- [ ] Migrations applied, seed visible on the site
- [ ] First admin created and can log in
- [ ] Real photos uploaded to the `gallery` bucket; contact info updated in `/admin/settings`
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production domain (fixes sitemap/OG URLs)
- [ ] Custom domain + HTTPS configured
- [ ] Replace remaining Unsplash/demo imagery with real photos and remove the `images.unsplash.com` entry from `next.config.ts`
