# Shehjaar Homes — Website & CMS

A modern, production-ready website and content-management system for **Shehjaar Homes**, a Section 8 not-for-profit caring for senior citizens across India.

Built with **Next.js (App Router) · React · TypeScript · Tailwind CSS · Supabase**. The brand identity (warm greens, calm blues, soft cards) is preserved from the original site and modernised for accessibility, performance and SEO.

---

## ✨ Highlights

- **Runs before you connect a database.** Every public page falls back to built-in content (`src/lib/content/fallback.ts`) when Supabase isn't configured, so you can preview the UI instantly.
- **No-code content management.** Staff edit programs, news, events, newsletters, gallery, contact info and more from a secure `/admin` dashboard — no code changes needed.
- **Secure by default.** Row Level Security on every table; role-based admin access (`admin` / `editor` / `viewer`); admin routes are auth-guarded by middleware and re-checked server-side.
- **SEO & accessibility.** Per-page metadata, Open Graph, `sitemap.xml`, `robots.txt`, semantic HTML, skip-link, focus rings, reduced-motion support, keyboard-friendly carousel & gallery.

## 🚀 Quick start

```bash
# 1. Install
npm install

# 2. (Optional) connect Supabase — the site runs without this in demo mode
cp .env.local.example .env.local   # then fill in your keys

# 3. Run
npm run dev                        # http://localhost:3000
```

Admin lives at **`/admin`** (login at `/admin/login`).

## 🗄️ Connect Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Run the SQL in order in the Supabase **SQL Editor** (or via the CLI):
   - `supabase/migrations/0001_init.sql` — schema, RLS, storage buckets
   - `supabase/migrations/0002_seed.sql` — content migrated from the old site
3. Copy **Project URL** and **anon key** (Project Settings → API) into `.env.local`.
4. Create your first admin — see `docs/DEPLOYMENT.md` → *Creating the first admin*.

## 📚 Documentation

| Doc | What's inside |
| --- | --- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Folder structure, data flow, component & page architecture, how to add a CRUD module |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | Supabase setup, first admin, Vercel deploy, payments, env vars |
| [`docs/SECURITY.md`](docs/SECURITY.md) | RLS model, auth flow, threat checklist |
| [`docs/MIGRATION.md`](docs/MIGRATION.md) | How the old HTML/CSS/JS maps to the new app |

## 🧭 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run db:types` | Regenerate `database.types.ts` from your linked Supabase project |

## 📦 Status of admin modules

| Module | State |
| --- | --- |
| Programs | ✅ Full CRUD |
| News & Announcements | ✅ Full CRUD + rich-text editor |
| Contact & Social settings | ✅ Full edit |
| Homepage / About | 🟡 Read view + scaffold (uses the same settings pattern) |
| Events / Newsletters / Gallery / Volunteers | 🟡 Scaffolded list views — wire up by copying the Programs pattern (see ARCHITECTURE.md) |

The remaining modules are intentionally scaffolded with a clear, repeatable pattern so non-AI contributors can finish them quickly.
