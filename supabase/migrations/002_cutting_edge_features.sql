-- Migration 002: Cutting-Edge Features for TLink
-- Adds OS targeting, Geo targeting, OpenGraph Social Previews, Webhook Alerts, and Link-in-Bio pages.

-- 1. Extend links table with cutting-edge routing & preview columns
alter table public.links
  add column if not exists ios_url text,
  add column if not exists android_url text,
  add column if not exists geo_targets jsonb default '{}'::jsonb,
  add column if not exists og_title text,
  add column if not exists og_description text,
  add column if not exists og_image text,
  add column if not exists webhook_url text;

-- 2. Bio Pages Table for Link-in-Bio Micro Pages (/bio/[handle])
create table if not exists public.bio_pages (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  handle text not null unique,
  display_name text not null,
  bio text,
  avatar_url text,
  theme text default 'obsidian',
  social_links jsonb default '{}'::jsonb,
  custom_links jsonb default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_bio_pages_handle on public.bio_pages(lower(handle));
create index if not exists idx_bio_pages_owner on public.bio_pages(owner_id);

alter table public.bio_pages enable row level security;

-- Policies for public viewing & owner management
drop policy if exists "Bio pages are public for view" on public.bio_pages;
create policy "Bio pages are public for view"
  on public.bio_pages for select
  using (true);

drop policy if exists "Users can manage own bio page" on public.bio_pages;
create policy "Users can manage own bio page"
  on public.bio_pages for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

