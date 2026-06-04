# Security

## Authentication flow

1. Staff sign in at `/admin/login` → `signIn` server action calls `supabase.auth.signInWithPassword`.
2. Supabase issues a session stored in **httpOnly cookies** managed by `@supabase/ssr`.
3. `src/middleware.ts` runs on every request, refreshes the session, and **redirects unauthenticated users away from `/admin`**.
4. The dashboard layout calls `requireStaff()` server-side, which re-validates the user with `auth.getUser()` (not just `getSession`) and checks the DB role.
5. Every mutating Server Action calls `requireStaff()` again before writing.

> Defence in depth: middleware → server guard → **Row Level Security**. Even if a UI guard is bypassed, the database rejects unauthorised writes.

## Authorisation (Row Level Security)

RLS is enabled on **every** table. Policy summary:

| Table type | Public (anon) | Staff (admin/editor) |
| --- | --- | --- |
| Content (programs, events, news, newsletters, gallery, volunteer opps) | read **published only** | full read/write |
| `site_settings` | read | write |
| Intake (contact_messages, volunteer_applications, subscribers) | **insert only** | read/update |
| `profiles` | read own row | admin: full |

Role checks use `public.is_staff()` / `public.is_admin()`, which are `security definer` functions reading `profiles`. **Roles are never accepted from the client** — `profiles.role` can only be changed by an admin (enforced by policy), and a self-update policy explicitly prevents users from elevating their own role.

## Secrets

- `SUPABASE_SERVICE_ROLE_KEY` bypasses RLS — it is **server-only**, never prefixed `NEXT_PUBLIC_`, never imported into a Client Component, and excluded from git via `.gitignore`.
- Only the anon key reaches the browser; it is safe because RLS constrains it.

## Input handling

- All form inputs are validated with **Zod** server-side (`actions/public.ts`, `admin/actions.ts`).
- Public intake forms (contact, volunteer, subscribe) are insert-only and rate-limitable at the edge.
- Rich-text HTML is authored only by authenticated staff and rendered scoped under `.prose-shehjaar`. If you later allow untrusted HTML, add server-side sanitisation (e.g. `sanitize-html`).

## HTTP hardening

`next.config.ts` sets `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, and a restrictive `Permissions-Policy`. `poweredByHeader` is disabled. Admin pages are `noindex`.

## Checklist before go-live

- [ ] RLS confirmed enabled on all tables (Supabase → Auth → Policies)
- [ ] Service-role key only in server env, not committed
- [ ] First admin created via dashboard, not via public signup
- [ ] Supabase Auth redirect allow-list restricted to your domain
- [ ] Consider Supabase **leaked-password protection** and email confirmations (Auth settings)
- [ ] Add a CAPTCHA / rate limit to public forms if spam appears
- [ ] Review Storage bucket size/MIME limits
