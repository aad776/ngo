-- ============================================================================
-- One-shot admin bootstrap.
--
-- Run this in the Supabase SQL Editor AFTER you have:
--   1. run migrations 0001_init.sql and 0002_seed.sql, and
--   2. created the user (Dashboard → Authentication → Users → Add user,
--      with email + password and "Auto Confirm User" ticked).
--
-- The handle_new_user() trigger auto-creates a profile with role 'viewer',
-- which CANNOT reach the admin pages. This promotes that user to 'admin'.
-- Row-Level Security blocks a user from changing their own role, which is why
-- this must be run here (service-role context), not from the app.
--
-- 👉 Replace the email below with the one you registered, then Run.
-- ============================================================================

update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'you@example.com');

-- Verify it worked (should show one row with role = admin):
select p.id, u.email, p.role
from public.profiles p
join auth.users u on u.id = p.id
where u.email = 'you@example.com';
