-- ====================================================================
-- TTech Link Database Schema & Row-Level Security
-- Production-Ready Cutting-Edge Architecture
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

-- Profiles trigger upon user registration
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

-- 2. Folders Table
create table if not exists public.folders (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  color text default '#3b82f6',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_folders_owner_id on public.folders(owner_id);

-- 3. Links Table
create table if not exists public.links (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete cascade,
  folder_id uuid references public.folders(id) on delete set null,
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
  is_ab_test boolean default false not null,
  is_monitored boolean default true not null,
  last_health_status text default 'healthy',
  last_health_check_at timestamp with time zone,
  click_count bigint not null default 0 check (click_count >= 0),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  last_clicked_at timestamp with time zone
);

create index if not exists idx_links_short_code on public.links(short_code);
create index if not exists idx_links_owner_id on public.links(owner_id);
create index if not exists idx_links_folder_id on public.links(folder_id);
create index if not exists idx_links_created_at on public.links(created_at desc);
create index if not exists idx_links_status on public.links(status);
create index if not exists idx_links_expires_at on public.links(expires_at);

-- 4. A/B Traffic Splitting Variants
create table if not exists public.link_variants (
  id uuid primary key default gen_random_uuid(),
  link_id uuid not null references public.links(id) on delete cascade,
  destination_url text not null,
  label text not null default 'Variant B',
  weight integer not null default 50 check (weight >= 1 and weight <= 99),
  click_count bigint not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_link_variants_link_id on public.link_variants(link_id);

-- 5. Link Change History (Undo Any Change)
create table if not exists public.link_history (
  id uuid primary key default gen_random_uuid(),
  link_id uuid not null references public.links(id) on delete cascade,
  destination_url text not null,
  title text,
  changed_at timestamp with time zone default timezone('utc'::text, now()) not null,
  changed_by uuid references auth.users(id) on delete set null,
  version integer not null default 1
);

create index if not exists idx_link_history_link_id on public.link_history(link_id);

-- 6. Link Autopilot Health Checks (Broken Link Monitor)
create table if not exists public.link_health_checks (
  id uuid primary key default gen_random_uuid(),
  link_id uuid not null references public.links(id) on delete cascade,
  status_code integer,
  response_time_ms integer,
  is_healthy boolean not null default true,
  error_message text,
  checked_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_health_checks_link_id on public.link_health_checks(link_id);
create index if not exists idx_health_checks_checked_at on public.link_health_checks(checked_at desc);

-- 7. Click Events Table
create table if not exists public.click_events (
  id uuid primary key default gen_random_uuid(),
  link_id uuid not null references public.links(id) on delete cascade,
  variant_id uuid references public.link_variants(id) on delete set null,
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
create index if not exists idx_click_events_variant_id on public.click_events(variant_id);

-- 8. Tags Table
create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  color text default '#6366f1',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint unique_owner_tag_name unique (owner_id, name)
);

create index if not exists idx_tags_owner_id on public.tags(owner_id);

-- 9. Link Tags Table
create table if not exists public.link_tags (
  link_id uuid not null references public.links(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (link_id, tag_id)
);

create index if not exists idx_link_tags_tag_id on public.link_tags(tag_id);

-- 10. Developer API Keys Table
create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  key_prefix text not null,
  key_hash text not null,
  last_used_at timestamp with time zone,
  revoked_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_api_keys_owner_id on public.api_keys(owner_id);
create index if not exists idx_api_keys_key_prefix on public.api_keys(key_prefix);

-- 11. Abuse Reports Table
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

-- 12. Audit Events Table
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

-- Atomic click increment function supporting A/B test variant tracking
create or replace function public.record_link_click(
  p_link_id uuid,
  p_variant_id uuid default null,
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
    variant_id,
    clicked_at,
    country_code,
    referrer_host,
    device_type,
    browser_family,
    os_family,
    is_bot
  ) values (
    p_link_id,
    p_variant_id,
    timezone('utc'::text, now()),
    p_country_code,
    p_referrer_host,
    p_device_type,
    p_browser_family,
    p_os_family,
    p_is_bot
  );

  -- 2. Increment main link click count
  update public.links
  set
    click_count = click_count + 1,
    last_clicked_at = timezone('utc'::text, now())
  where id = p_link_id;

  -- 3. If A/B variant used, increment variant click count
  if p_variant_id is not null then
    update public.link_variants
    set click_count = click_count + 1
    where id = p_variant_id;
  end if;
end;
$$ language plpgsql security definer;

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

alter table public.profiles enable row level security;
alter table public.folders enable row level security;
alter table public.links enable row level security;
alter table public.link_variants enable row level security;
alter table public.link_history enable row level security;
alter table public.link_health_checks enable row level security;
alter table public.click_events enable row level security;
alter table public.tags enable row level security;
alter table public.link_tags enable row level security;
alter table public.api_keys enable row level security;
alter table public.abuse_reports enable row level security;
alter table public.audit_events enable row level security;

-- Profiles Policies
create policy "Profiles viewable by owner or admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own display_name/avatar"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check ((public.is_admin()) or (auth.uid() = id and role = (select role from public.profiles where id = auth.uid())));

-- Folders Policies
create policy "Users manage own folders"
  on public.folders for all
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

-- Links Policies
create policy "Public can read active links by short code"
  on public.links for select
  using (status = 'active' or owner_id = auth.uid() or public.is_admin());

create policy "Users create links"
  on public.links for insert
  with check (
    (auth.uid() is not null and owner_id = auth.uid())
    or (auth.uid() is null and owner_id is null)
    or public.is_admin()
  );

create policy "Owners and admins update links"
  on public.links for update
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

create policy "Owners and admins delete links"
  on public.links for delete
  using (owner_id = auth.uid() or public.is_admin());

-- Link Variants Policies (A/B testing)
create policy "Owners manage link variants"
  on public.link_variants for all
  using (
    public.is_admin() or exists (
      select 1 from public.links
      where links.id = link_variants.link_id and links.owner_id = auth.uid()
    )
  )
  with check (
    public.is_admin() or exists (
      select 1 from public.links
      where links.id = link_variants.link_id and links.owner_id = auth.uid()
    )
  );

-- Link History Policies
create policy "Owners view link history"
  on public.link_history for select
  using (
    public.is_admin() or exists (
      select 1 from public.links
      where links.id = link_history.link_id and links.owner_id = auth.uid()
    )
  );

-- Health Checks Policies
create policy "Owners view health checks"
  on public.link_health_checks for select
  using (
    public.is_admin() or exists (
      select 1 from public.links
      where links.id = link_health_checks.link_id and links.owner_id = auth.uid()
    )
  );

-- Click Events Policies
create policy "Link owners view click events"
  on public.click_events for select
  using (
    public.is_admin() or exists (
      select 1 from public.links
      where links.id = click_events.link_id and links.owner_id = auth.uid()
    )
  );

create policy "Anyone can insert click events via redirect"
  on public.click_events for insert
  with check (true);

-- Tags Policies
create policy "Users manage own tags"
  on public.tags for all
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

-- Link Tags Policies
create policy "Users manage link tags for own links"
  on public.link_tags for all
  using (
    public.is_admin() or exists (
      select 1 from public.links
      where links.id = link_tags.link_id and links.owner_id = auth.uid()
    )
  );

-- API Keys Policies
create policy "Users manage own API keys"
  on public.api_keys for all
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

-- Abuse Reports Policies
create policy "Anyone can insert abuse reports"
  on public.abuse_reports for insert
  with check (true);

create policy "Only admins view/update abuse reports"
  on public.abuse_reports for all
  using (public.is_admin())
  with check (public.is_admin());

-- Audit Events Policies
create policy "Only admins view audit events"
  on public.audit_events for select
  using (public.is_admin());

create policy "Anyone can record audit events"
  on public.audit_events for insert
  with check (true);
