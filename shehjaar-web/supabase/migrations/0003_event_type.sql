-- ============================================================================
-- Migration 0003: Add event_type to events table
-- Splits events into "regular" (community activities) and "featured" (official)
-- ============================================================================

-- Create the event_type enum
create type public.event_type as enum ('regular', 'featured');

-- Add event_type column with default 'regular'
alter table public.events
  add column event_type public.event_type not null default 'regular';

-- Migrate existing National Conference events to 'featured'
update public.events
set event_type = 'featured'
where slug in (
  'national-conference-2026',
  'national-conference-2024',
  'national-conference-2023',
  'conference-2019'
);

-- Index for efficient filtering by type
create index events_type_status_idx on public.events(event_type, status, starts_at desc);
