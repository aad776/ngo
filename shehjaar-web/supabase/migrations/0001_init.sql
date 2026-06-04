-- ============================================================================
-- Shehjaar Homes — Database schema
-- Migration 0001: initial schema, RLS, helpers
-- ============================================================================
-- Conventions:
--   * Every content table has created_at / updated_at (auto-maintained).
--   * Publishable content uses a `status` enum + `published_at`.
--   * Row Level Security (RLS) is ON for every table. Public can only READ
--     published rows; writes require an authenticated admin/editor.
--   * Role checks go through public.is_staff() / public.is_admin() which read
--     the `profiles` table — never trust client-supplied roles.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Enums
-- ----------------------------------------------------------------------------
create type public.user_role as enum ('admin', 'editor', 'viewer');
create type public.content_status as enum ('draft', 'published', 'archived');
create type public.volunteer_app_status as enum ('new', 'reviewing', 'accepted', 'declined');
create type public.message_status as enum ('new', 'read', 'responded', 'spam');

-- ----------------------------------------------------------------------------
-- Helper: keep updated_at fresh
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 1. PROFILES (mirrors auth.users, holds the role)
-- ============================================================================
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  avatar_url  text,
  role        public.user_role not null default 'viewer',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.profiles is 'Application users. Role drives admin access; never settable by the client.';

create trigger trg_profiles_updated
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Auto-create a profile whenever an auth user is created.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'full_name', new.email),
          new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Role-check helpers (security definer so they can read profiles under RLS).
create or replace function public.is_staff()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ============================================================================
-- 2. SITE SETTINGS  (singleton key/value for global content & contact info)
-- ============================================================================
create table public.site_settings (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

comment on table public.site_settings is 'Global editable content: contact info, social links, hero, mission, etc. One row per logical group.';

create trigger trg_site_settings_updated
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 3. PROGRAMS
-- ============================================================================
create table public.programs (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  slug         text unique not null,
  summary      text,
  description  text,
  icon         text,                       -- lucide icon name
  cover_url    text,
  sort_order   int not null default 0,
  status       public.content_status not null default 'draft',
  published_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index programs_status_idx on public.programs(status, sort_order);
create trigger trg_programs_updated before update on public.programs
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 4. GALLERY (albums + images)
-- ============================================================================
create table public.gallery_albums (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text unique not null,
  description text,
  cover_url   text,
  sort_order  int not null default 0,
  status      public.content_status not null default 'published',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger trg_gallery_albums_updated before update on public.gallery_albums
  for each row execute function public.set_updated_at();

create table public.gallery_images (
  id          uuid primary key default gen_random_uuid(),
  album_id    uuid references public.gallery_albums(id) on delete set null,
  image_url   text not null,
  storage_path text,                       -- path within the 'gallery' storage bucket
  caption     text,
  alt_text    text,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);
create index gallery_images_album_idx on public.gallery_images(album_id, sort_order);

-- ============================================================================
-- 5. EVENTS
-- ============================================================================
create table public.events (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  slug         text unique not null,
  summary      text,
  body         text,                        -- rich HTML
  location     text,
  starts_at    timestamptz,
  ends_at      timestamptz,
  cover_url    text,
  status       public.content_status not null default 'draft',
  published_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index events_status_starts_idx on public.events(status, starts_at desc);
create trigger trg_events_updated before update on public.events
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 6. NEWS & ANNOUNCEMENTS
-- ============================================================================
create table public.news_articles (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  slug         text unique not null,
  excerpt      text,
  body         text,                        -- rich HTML
  cover_url    text,
  author_id    uuid references public.profiles(id) on delete set null,
  status       public.content_status not null default 'draft',
  published_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index news_status_pub_idx on public.news_articles(status, published_at desc);
create trigger trg_news_updated before update on public.news_articles
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 7. NEWSLETTERS  (rich body + optional PDF attachment + archive)
-- ============================================================================
create table public.newsletters (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  slug          text unique not null,
  issue_number  int,
  summary       text,
  body          text,                       -- rich HTML from the editor
  pdf_url       text,                       -- public URL of attached PDF
  pdf_path      text,                       -- storage path within 'newsletters' bucket
  cover_url     text,
  status        public.content_status not null default 'draft',
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index newsletters_status_pub_idx on public.newsletters(status, published_at desc);
-- Full-text search across title/summary/body for the archive search box.
alter table public.newsletters
  add column search_tsv tsvector
  generated always as (
    to_tsvector('english',
      coalesce(title,'') || ' ' || coalesce(summary,'') || ' ' || coalesce(body,''))
  ) stored;
create index newsletters_search_idx on public.newsletters using gin(search_tsv);
create trigger trg_newsletters_updated before update on public.newsletters
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 8. VOLUNTEER OPPORTUNITIES + APPLICATIONS
-- ============================================================================
create table public.volunteer_opportunities (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  slug          text unique not null,
  description   text,
  location      text,
  commitment    text,                       -- e.g. "4 hrs / week"
  is_open       boolean not null default true,
  sort_order    int not null default 0,
  status        public.content_status not null default 'published',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger trg_vol_opp_updated before update on public.volunteer_opportunities
  for each row execute function public.set_updated_at();

create table public.volunteer_applications (
  id             uuid primary key default gen_random_uuid(),
  opportunity_id uuid references public.volunteer_opportunities(id) on delete set null,
  full_name      text not null,
  email          text not null,
  phone          text,
  message        text,
  status         public.volunteer_app_status not null default 'new',
  created_at     timestamptz not null default now()
);

-- ============================================================================
-- 9. CONTACT MESSAGES  (public form submissions)
-- ============================================================================
create table public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  subject     text,
  message     text not null,
  status      public.message_status not null default 'new',
  created_at  timestamptz not null default now()
);

-- ============================================================================
-- 10. NEWSLETTER SUBSCRIBERS (email capture)
-- ============================================================================
create table public.subscribers (
  id            uuid primary key default gen_random_uuid(),
  email         text unique not null,
  is_confirmed  boolean not null default false,
  created_at    timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================
alter table public.profiles                enable row level security;
alter table public.site_settings           enable row level security;
alter table public.programs                enable row level security;
alter table public.gallery_albums          enable row level security;
alter table public.gallery_images          enable row level security;
alter table public.events                  enable row level security;
alter table public.news_articles           enable row level security;
alter table public.newsletters             enable row level security;
alter table public.volunteer_opportunities enable row level security;
alter table public.volunteer_applications  enable row level security;
alter table public.contact_messages        enable row level security;
alter table public.subscribers             enable row level security;

-- ---- profiles -------------------------------------------------------------
create policy "profiles: self read"   on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "profiles: self update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));
create policy "profiles: admin all"   on public.profiles for all using (public.is_admin()) with check (public.is_admin());

-- ---- site_settings --------------------------------------------------------
create policy "settings: public read" on public.site_settings for select using (true);
create policy "settings: staff write" on public.site_settings for all using (public.is_staff()) with check (public.is_staff());

-- ---- generic published-read + staff-write helper applied per table --------
-- programs
create policy "programs: public read"  on public.programs for select using (status = 'published' or public.is_staff());
create policy "programs: staff write"  on public.programs for all using (public.is_staff()) with check (public.is_staff());
-- gallery_albums
create policy "albums: public read"    on public.gallery_albums for select using (status = 'published' or public.is_staff());
create policy "albums: staff write"    on public.gallery_albums for all using (public.is_staff()) with check (public.is_staff());
-- gallery_images
create policy "images: public read"    on public.gallery_images for select using (true);
create policy "images: staff write"    on public.gallery_images for all using (public.is_staff()) with check (public.is_staff());
-- events
create policy "events: public read"    on public.events for select using (status = 'published' or public.is_staff());
create policy "events: staff write"    on public.events for all using (public.is_staff()) with check (public.is_staff());
-- news
create policy "news: public read"      on public.news_articles for select using (status = 'published' or public.is_staff());
create policy "news: staff write"      on public.news_articles for all using (public.is_staff()) with check (public.is_staff());
-- newsletters
create policy "news_l: public read"    on public.newsletters for select using (status = 'published' or public.is_staff());
create policy "news_l: staff write"    on public.newsletters for all using (public.is_staff()) with check (public.is_staff());
-- volunteer opportunities
create policy "vopp: public read"      on public.volunteer_opportunities for select using (status = 'published' or public.is_staff());
create policy "vopp: staff write"      on public.volunteer_opportunities for all using (public.is_staff()) with check (public.is_staff());

-- ---- write-only public intake (anyone can insert, only staff can read) ----
-- volunteer applications
create policy "vapp: public insert"    on public.volunteer_applications for insert with check (true);
create policy "vapp: staff read"       on public.volunteer_applications for select using (public.is_staff());
create policy "vapp: staff update"     on public.volunteer_applications for update using (public.is_staff()) with check (public.is_staff());
-- contact messages
create policy "msg: public insert"     on public.contact_messages for insert with check (true);
create policy "msg: staff read"        on public.contact_messages for select using (public.is_staff());
create policy "msg: staff update"      on public.contact_messages for update using (public.is_staff()) with check (public.is_staff());
-- subscribers
create policy "subs: public insert"    on public.subscribers for insert with check (true);
create policy "subs: staff read"       on public.subscribers for select using (public.is_staff());

-- ============================================================================
-- STORAGE BUCKETS  (public read, staff write enforced via storage policies)
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true),
       ('gallery', 'gallery', true),
       ('newsletters', 'newsletters', true)
on conflict (id) do nothing;

create policy "storage: public read"
  on storage.objects for select
  using (bucket_id in ('media', 'gallery', 'newsletters'));

create policy "storage: staff upload"
  on storage.objects for insert to authenticated
  with check (bucket_id in ('media', 'gallery', 'newsletters') and public.is_staff());

create policy "storage: staff update"
  on storage.objects for update to authenticated
  using (bucket_id in ('media', 'gallery', 'newsletters') and public.is_staff());

create policy "storage: staff delete"
  on storage.objects for delete to authenticated
  using (bucket_id in ('media', 'gallery', 'newsletters') and public.is_staff());
