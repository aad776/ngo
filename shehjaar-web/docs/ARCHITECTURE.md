# Architecture

## Stack & rationale

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js (App Router)** | Server Components for fast, SEO-friendly pages; Server Actions for forms without a separate API layer |
| Language | **TypeScript** (strict) | Safety across DB ↔ UI |
| Styling | **Tailwind CSS** | Brand palette encoded as design tokens (`tailwind.config.ts`) |
| Backend | **Supabase** | Postgres + Auth + Storage + RLS in one managed service |
| Editor | **TipTap** | Accessible rich text for news/newsletters |
| Validation | **Zod** | Validate every form submission server-side |

## Data flow

```
Public page (Server Component)
  └─ src/lib/data.ts  ──►  Supabase (RLS: published only)  ──► UI
                     └─►  fallback.ts (if no DB / empty / error)

Admin page (Server Component, guarded by requireStaff)
  └─ src/lib/admin-data.ts ──► Supabase (RLS: staff see all)
Admin form (Client Component, useActionState)
  └─ Server Action (src/app/admin/actions.ts)
       ├─ requireStaff()        # re-check auth + role
       ├─ Zod validate
       ├─ Supabase write (RLS enforces staff)
       └─ revalidatePath()      # refresh affected public pages
```

Two key principles:
1. **The public site never hard-depends on the database.** `data.ts` always has a fallback, so an outage or a fresh clone still renders.
2. **Authorisation is enforced in three places:** middleware (route guard) → server layout (`requireStaff`) → RLS (database). The UI hiding a button is never the security boundary.

## Folder structure

```
shehjaar-web/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                 # root: fonts, metadata, skip-link
│  │  ├─ globals.css                # Tailwind + brand base styles
│  │  ├─ sitemap.ts / robots.ts     # SEO
│  │  ├─ not-found.tsx
│  │  ├─ actions/public.ts          # contact / volunteer / subscribe actions
│  │  ├─ (public)/                  # public route group (Navbar + Footer)
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx                # Home
│  │  │  ├─ about, programs, impact, gallery
│  │  │  ├─ events/ + events/[slug]
│  │  │  ├─ news/ + news/[slug]
│  │  │  ├─ newsletter/ + newsletter/[slug]
│  │  │  ├─ volunteer, contact, donate
│  │  └─ admin/
│  │     ├─ layout.tsx              # noindex wrapper
│  │     ├─ login/, denied/         # public (no guard)
│  │     ├─ actions.ts              # admin auth + CRUD server actions
│  │     └─ (dashboard)/            # guarded group (requireStaff + Sidebar)
│  │        ├─ layout.tsx
│  │        ├─ page.tsx             # dashboard
│  │        ├─ programs/ (+new, +[id])    ✅ full CRUD
│  │        ├─ news/ (+new, +[id])        ✅ full CRUD
│  │        ├─ settings/                  ✅ contact + social
│  │        └─ homepage, about, events, newsletters, gallery, volunteers (scaffold)
│  ├─ components/
│  │  ├─ ui/        # Button, Card, Container, Section, Icon
│  │  ├─ layout/    # Navbar, Footer, PageHeader
│  │  ├─ forms/     # ContactForm, VolunteerForm, SubscribeForm
│  │  ├─ admin/     # Sidebar, forms, RichTextEditor, ui helpers
│  │  ├─ ImageCarousel.tsx, GalleryGrid.tsx, RichText.tsx
│  ├─ lib/
│  │  ├─ env.ts, utils.ts, types.ts
│  │  ├─ data.ts          # PUBLIC fetchers (published only, with fallback)
│  │  ├─ admin-data.ts    # ADMIN fetchers (all rows)
│  │  ├─ auth.ts          # getProfile / requireStaff / requireAdmin
│  │  ├─ content/fallback.ts
│  │  └─ supabase/        # client, server, middleware, database.types
│  └─ middleware.ts       # session refresh + /admin guard
├─ supabase/migrations/   # 0001_init.sql, 0002_seed.sql
├─ public/images/         # migrated photos
└─ docs/
```

## Component architecture

- **Server Components by default** (pages, layouts, data display). They fetch data directly and stream HTML.
- **Client Components** only where interactivity is needed: `Navbar` (mobile menu), `ImageCarousel`, `GalleryGrid` (lightbox), every form (`useActionState`), `RichTextEditor`, `Sidebar`.
- **UI primitives** (`Button`, `Card`, `Section`, `Container`) keep spacing/elevation/typography consistent and on-brand.

## Page architecture (SEO)

Each public page exports `metadata` (or `generateMetadata` for dynamic routes) feeding `<title>`, description and Open Graph. The root layout sets `metadataBase` and a title template. `sitemap.ts` enumerates static routes plus DB-driven news/newsletters/events; `robots.ts` allows everything except `/admin`.

## Adding a CRUD module (the repeatable pattern)

Use **Programs** as the template. To finish e.g. **Events**:

1. **Action** — in `src/app/admin/actions.ts` add `saveEvent` + `deleteEvent` with a Zod schema (copy `saveProgram`). Call `requireStaff()`, validate, write, then `revalidatePath("/events")`.
2. **Form** — add `src/components/admin/EventForm.tsx` (copy `ProgramForm`/`NewsForm`; use `RichTextEditor` for the body, date inputs for `starts_at`/`ends_at`).
3. **Pages** — under `src/app/admin/(dashboard)/events/` add `page.tsx` (list with edit/delete — copy the Programs list), `new/page.tsx`, and `[id]/page.tsx`.
4. Done — the public `/events` pages already read live data via `src/lib/data.ts`.

Gallery additionally uses **Supabase Storage**: upload via the browser client to the `gallery` bucket, then insert a `gallery_images` row with the public URL. Newsletters work the same way for PDF attachments (`newsletters` bucket → `pdf_url`).
