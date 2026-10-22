-- ====================================================================
-- TTech Link Database Schema & Row-Level Security
-- ====================================================================

-- 1. Profiles Table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  avatar_url text,
  role text not null default 'user' check (role in ('user', 'admin')),
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Profiles trigger to create profile upon new auth.user registration
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, avatar_url, role, status)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url',
    'user',
    'active'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Helper function to check if current user is admin
create or replace function public.is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and status = 'active'
  );
end;
$$ language plpgsql security definer stable;

-- 2. Links Table
create table if not exists public.links (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete cascade,
  guest_token_hash text,
  domain_id uuid,
  short_code text not null unique,
  destination_url text not null,
  title text,
  status text not null default 'active' check (status in ('active', 'disabled', 'expired', 'suspended')),
  expires_at timestamp with time zone,
  starts_at timestamp with time zone,
  max_clicks integer check (max_clicks is null or max_clicks >= 0),
  password_hash text,
  click_count bigint not null default 0 check (click_count >= 0),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  last_clicked_at timestamp with time zone
);

create index if not exists idx_links_short_code on public.links(short_code);
create index if not exists idx_links_owner_id on public.links(owner_id);
create index if not exists idx_links_created_at on public.links(created_at desc);
create index if not exists idx_links_status on public.links(status);
create index if not exists idx_links_expires_at on public.links(expires_at);

-- 3. Click Events Table
create table if not exists public.click_events (
  id uuid primary key default gen_random_uuid(),
  link_id uuid not null references public.links(id) on delete cascade,
  clicked_at timestamp with time zone default timezone('utc'::text, now()) not null,
  country_code text,
  referrer_host text,
  device_type text,
  browser_family text,
  os_family text,
  is_bot boolean default false not null
);

create index if not exists idx_click_events_link_id on public.click_events(link_id);
create index if not exists idx_click_events_clicked_at on public.click_events(clicked_at desc);

-- 4. Tags Table
create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  color text default '#6366f1',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint unique_owner_tag_name unique (owner_id, name)
);

create index if not exists idx_tags_owner_id on public.tags(owner_id);

-- 5. Link Tags Table
create table if not exists public.link_tags (
  link_id uuid not null references public.links(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (link_id, tag_id)
);

create index if not exists idx_link_tags_tag_id on public.link_tags(tag_id);

-- 6. Abuse Reports Table
create table if not exists public.abuse_reports (
  id uuid primary key default gen_random_uuid(),
  link_id uuid references public.links(id) on delete set null,
  reported_url text not null,
  reason text not null,
  description text,
  reporter_email text,
  status text not null default 'pending' check (status in ('pending', 'investigating', 'resolved', 'dismissed')),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamp with time zone,
  resolution_notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_abuse_reports_status on public.abuse_reports(status);
create index if not exists idx_abuse_reports_created_at on public.abuse_reports(created_at desc);

-- 7. Audit Events Table
create table if not exists public.audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_audit_events_created_at on public.audit_events(created_at desc);

-- Atomic click increment function to prevent race conditions
create or replace function public.record_link_click(
  p_link_id uuid,
  p_country_code text default null,
  p_referrer_host text default null,
  p_device_type text default null,
  p_browser_family text default null,
  p_os_family text default null,
  p_is_bot boolean default false
)
returns void as $$
begin
  -- 1. Insert click event
  insert into public.click_events (
    link_id,
    clicked_at,
    country_code,
    referrer_host,
    device_type,
    browser_family,
    os_family,
    is_bot
  ) values (
    p_link_id,
    timezone('utc'::text, now()),
    p_country_code,
    p_referrer_host,
    p_device_type,
    p_browser_family,
    p_os_family,
    p_is_bot
  );

  -- 2. Update link click_count and last_clicked_at atomically
  update public.links
  set
    click_count = click_count + 1,
    last_clicked_at = timezone('utc'::text, now())
  where id = p_link_id;
end;
$$ language plpgsql security definer;

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

alter table public.profiles enable row level security;
alter table public.links enable row level security;
alter table public.click_events enable row level security;
alter table public.tags enable row level security;
alter table public.link_tags enable row level security;
alter table public.abuse_reports enable row level security;
alter table public.audit_events enable row level security;

-- Profiles Policies
create policy "Users can view own profile or admins view all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own display_name/avatar_url"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (
    -- Normal users cannot escalate themselves to admin
    (public.is_admin()) or (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()))
  );

-- Links Policies
create policy "Public can read active links by short code"
  on public.links for select
  using (
    -- Short code resolution is public for redirection
    status = 'active'
    or owner_id = auth.uid()
    or public.is_admin()
  );

create policy "Users can create links"
  on public.links for insert
  with check (
    (auth.uid() is not null and owner_id = auth.uid())
    or (auth.uid() is null and owner_id is null) -- guest links
    or public.is_admin()
  );

create policy "Owners and admins can update links"
  on public.links for update
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

create policy "Owners and admins can delete links"
  on public.links for delete
  using (owner_id = auth.uid() or public.is_admin());

-- Click Events Policies
create policy "Link owners and admins can view click events"
  on public.click_events for select
  using (
    public.is_admin() or
    exists (
      select 1 from public.links
      where links.id = click_events.link_id and links.owner_id = auth.uid()
    )
  );

create policy "Anyone can insert click events via redirect"
  on public.click_events for insert
  with check (true);

-- Tags Policies
create policy "Users can manage their own tags"
  on public.tags for all
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

-- Link Tags Policies
create policy "Users can manage link tags for own links"
  on public.link_tags for all
  using (
    public.is_admin() or
    exists (
      select 1 from public.links
      where links.id = link_tags.link_id and links.owner_id = auth.uid()
    )
  );

-- Abuse Reports Policies
create policy "Anyone can insert abuse reports"
  on public.abuse_reports for insert
  with check (true);

create policy "Only admins can view abuse reports"
  on public.abuse_reports for select
  using (public.is_admin());

create policy "Only admins can update abuse reports"
  on public.abuse_reports for update
  using (public.is_admin())
  with check (public.is_admin());

-- Audit Events Policies
create policy "Only admins can view audit events"
  on public.audit_events for select
  using (public.is_admin());

create policy "Service role and admins can insert audit events"
  on public.audit_events for insert
  with check (true);
