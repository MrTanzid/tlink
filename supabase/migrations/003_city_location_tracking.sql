-- Migration 003: Precise Geographic Location Tracking (City + Country)
-- Adds city_name column to click_events and updates record_link_click RPC function.

alter table public.click_events
  add column if not exists city_name text;

create index if not exists idx_click_events_city_name on public.click_events(city_name);

-- Update record_link_click RPC function to accept city_name parameter
create or replace function public.record_link_click(
  p_link_id uuid,
  p_variant_id uuid default null,
  p_country_code text default null,
  p_referrer_host text default null,
  p_device_type text default null,
  p_browser_family text default null,
  p_os_family text default null,
  p_is_bot boolean default false,
  p_city_name text default null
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
    is_bot,
    city_name
  ) values (
    p_link_id,
    p_variant_id,
    timezone('utc'::text, now()),
    p_country_code,
    p_referrer_host,
    p_device_type,
    p_browser_family,
    p_os_family,
    p_is_bot,
    p_city_name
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

