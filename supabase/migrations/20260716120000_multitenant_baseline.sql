-- ============================================================================
-- Multi-tenant baseline for the fans-network platform.
--
-- This is a FRESH-INSTANCE rebuild of the single-site schema this codebase
-- shipped with (see the Croatia repo for that history), redesigned tenant-
-- first: every content table carries site_id, uniqueness is per-site, and the
-- analytics RPCs take a _site_id filter. Deliberate fixes vs the old schema:
--   * creator_events CHECKs now match what the app actually sends
--     (link_type gains telegram/share/report; event_type stays view|click and
--     the INSERT policy no longer advertises an 'outbound' the CHECK rejects)
--   * exactly one updated_at trigger, one signup trigger, one storage read
--     policy, one contact-message INSERT policy (with the length validation)
--   * creator_stats filters is_preview so the view agrees with the RPCs
--   * analytics_summary regains the revoke/grant ACL the old schema lost
--   * analytics_timeseries buckets in a caller-supplied timezone
--   * no orphaned cron job (only creator_events cleanup is scheduled)
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Roles & auth plumbing (global — one admin team spans all sites)
-- ---------------------------------------------------------------------------
create type public.app_role as enum ('admin', 'moderator', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  );
$$;
revoke execute on function public.has_role(uuid, public.app_role) from anon;

create or replace function public.assert_admin()
returns void
language plpgsql stable security definer set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'admin') then
    raise exception 'admin role required' using errcode = '42501';
  end if;
end;
$$;
revoke all on function public.assert_admin() from public;
grant execute on function public.assert_admin() to authenticated;

create policy "Users can view own roles"
  on public.user_roles for select to authenticated
  using (auth.uid() = user_id);
create policy "Admins can view all roles"
  on public.user_roles for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can manage roles"
  on public.user_roles for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- Owner bootstrap: grant admin ONLY to the known owner email on signup.
-- (No first-user-becomes-admin race — the login page is public.)
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if new.email = 'onlyfanscreatoragency@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict do nothing;
  end if;
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Sites — the tenant anchor. Rendering config lives in src/tenants/*.ts;
-- this row exists for FK integrity, launch gating, and the CORS allowlist.
-- ---------------------------------------------------------------------------
create table public.sites (
  id text primary key,
  domain text not null unique,
  name text not null,
  is_live boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.sites enable row level security;

create policy "Sites are publicly viewable"
  on public.sites for select using (true);
create policy "Admins can manage sites"
  on public.sites for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- ---------------------------------------------------------------------------
-- Shared trigger helper
-- ---------------------------------------------------------------------------
create or replace function public.update_updated_at_column()
returns trigger
language plpgsql set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Creators
-- ---------------------------------------------------------------------------
create table public.creators (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id),
  slug text not null,
  name text not null,
  handle text not null default '',
  city text not null default '',
  city_slug text not null default '',
  age integer not null default 21,
  bio text not null default '',
  bio_long text not null default '',
  description text not null default '',
  tags text[] not null default '{}',
  categories text[] not null default '{}',
  image text not null default '',
  cover text not null default '',
  subscribers text not null default '0',
  posts integer not null default 0,
  media integer not null default 0,
  price numeric not null default 9.99,
  price_full numeric,
  free_trial boolean not null default false,
  joined text not null default '',
  verified boolean not null default false,
  trending boolean not null default false,
  languages text[] not null default '{}',
  response_time text not null default '< 24h',
  profile_url text not null default '',
  instagram text not null default '',
  tiktok text not null default '',
  telegram text not null default '',
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (site_id, slug)
);
alter table public.creators enable row level security;

create index creators_site_visible_idx on public.creators (site_id, is_visible);
create index creators_site_city_idx on public.creators (site_id, city_slug);

create trigger update_creators_updated_at
  before update on public.creators
  for each row execute function public.update_updated_at_column();

create policy "Creators are publicly viewable"
  on public.creators for select using (true);
create policy "Admins can manage creators"
  on public.creators for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- ---------------------------------------------------------------------------
-- Taxonomies — tags/categories are per-site (labels are language-specific
-- data); languages are global (ISO-ish codes are universal).
-- ---------------------------------------------------------------------------
create table public.tags (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id),
  label text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (site_id, label)
);
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id),
  label text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (site_id, label)
);
create table public.languages (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  label text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.tags enable row level security;
alter table public.categories enable row level security;
alter table public.languages enable row level security;

create policy "Tags are publicly viewable" on public.tags for select using (true);
create policy "Admins manage tags" on public.tags for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Categories are publicly viewable" on public.categories for select using (true);
create policy "Admins manage categories" on public.categories for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Languages are publicly viewable" on public.languages for select using (true);
create policy "Admins manage languages" on public.languages for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- ---------------------------------------------------------------------------
-- Contact messages
-- ---------------------------------------------------------------------------
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id),
  name text not null,
  email text not null,
  subject text not null default '',
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
create index contact_messages_site_created_idx
  on public.contact_messages (site_id, created_at desc);

-- Single INSERT policy WITH the length validation (the old schema had a
-- permissive duplicate that voided it).
create policy "Anyone can submit a contact message"
  on public.contact_messages for insert to anon, authenticated
  with check (
    char_length(name) between 1 and 100
    and char_length(email) between 3 and 255
    and char_length(message) between 1 and 2000
    and char_length(subject) <= 200
  );
create policy "Admins can view contact messages"
  on public.contact_messages for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update contact messages"
  on public.contact_messages for update to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete contact messages"
  on public.contact_messages for delete to authenticated
  using (public.has_role(auth.uid(), 'admin'));

grant insert on public.contact_messages to anon;
grant select, insert, update, delete on public.contact_messages to authenticated;

-- ---------------------------------------------------------------------------
-- Creator events (analytics). CHECKs now match what track-event sends.
-- ---------------------------------------------------------------------------
create table public.creator_events (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id),
  creator_id uuid not null references public.creators (id) on delete cascade,
  event_type text not null check (event_type in ('view', 'click')),
  link_type text check (link_type in ('onlyfans', 'instagram', 'tiktok', 'telegram', 'share', 'report')),
  placement text,
  visitor_id text not null default '',
  referrer text,
  user_agent text,
  country text,
  country_name text,
  city text,
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  landing_path text,
  is_preview boolean not null default false,
  event_id uuid,
  created_at timestamptz not null default now()
);
alter table public.creator_events enable row level security;

create index creator_events_site_created_idx on public.creator_events (site_id, created_at desc);
create index creator_events_creator_created_idx on public.creator_events (creator_id, created_at desc);
create index creator_events_creator_type_idx on public.creator_events (creator_id, event_type);
create index creator_events_creator_country_idx on public.creator_events (creator_id, country);
create index creator_events_no_preview_idx on public.creator_events (created_at desc)
  where is_preview = false;

create policy "Anyone can insert valid events"
  on public.creator_events for insert
  with check (
    event_type in ('view', 'click')
    and exists (select 1 from public.creators c where c.id = creator_events.creator_id)
  );
create policy "Admins can view events"
  on public.creator_events for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete events"
  on public.creator_events for delete to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- ---------------------------------------------------------------------------
-- Stats view — security_invoker; filters previews so it agrees with the RPCs.
-- ---------------------------------------------------------------------------
create or replace view public.creator_stats
with (security_invoker = true)
as
select
  c.id as creator_id,
  c.site_id,
  count(*) filter (where e.event_type = 'view') as views,
  count(distinct e.visitor_id) filter (where e.event_type = 'view' and e.visitor_id <> '') as unique_views,
  count(*) filter (where e.event_type = 'click' and e.link_type = 'onlyfans') as clicks_onlyfans,
  count(*) filter (where e.event_type = 'click' and e.link_type = 'instagram') as clicks_instagram,
  count(*) filter (where e.event_type = 'click' and e.link_type = 'tiktok') as clicks_tiktok,
  count(*) filter (where e.event_type = 'click') as clicks_total
from public.creators c
left join public.creator_events e
  on e.creator_id = c.id and e.is_preview = false
group by c.id, c.site_id;

-- ---------------------------------------------------------------------------
-- Sitemap bookkeeping (per site)
-- ---------------------------------------------------------------------------
create table public.sitemap_meta (
  site_id text primary key references public.sites (id),
  last_refreshed_at timestamptz,
  last_url_count int
);
create table public.sitemap_pings (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id),
  engine text not null,
  url_count int not null default 0,
  status_code int,
  error text,
  created_at timestamptz not null default now()
);
alter table public.sitemap_meta enable row level security;
alter table public.sitemap_pings enable row level security;

create policy "admins read sitemap_meta" on public.sitemap_meta for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "admins write sitemap_meta" on public.sitemap_meta for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "admins read sitemap_pings" on public.sitemap_pings for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "admins insert sitemap_pings" on public.sitemap_pings for insert to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

-- ---------------------------------------------------------------------------
-- Analytics RPCs — all take _site_id (null = all sites), all assert_admin,
-- all carry the revoke/grant ACL.
-- ---------------------------------------------------------------------------
create or replace function public.analytics_summary(
  _from timestamptz,
  _to timestamptz,
  _creator_id uuid default null,
  _hide_preview boolean default true,
  _site_id text default null
)
returns table(views bigint, unique_views bigint, clicks bigint, clicks_of bigint, clicks_ig bigint, clicks_tt bigint)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  select
    coalesce(sum(case when ce.event_type = 'view' then 1 else 0 end), 0)::bigint,
    count(distinct case when ce.event_type = 'view' then ce.visitor_id end)::bigint,
    coalesce(sum(case when ce.event_type = 'click' then 1 else 0 end), 0)::bigint,
    coalesce(sum(case when ce.event_type = 'click' and ce.link_type = 'onlyfans' then 1 else 0 end), 0)::bigint,
    coalesce(sum(case when ce.event_type = 'click' and ce.link_type = 'instagram' then 1 else 0 end), 0)::bigint,
    coalesce(sum(case when ce.event_type = 'click' and ce.link_type = 'tiktok' then 1 else 0 end), 0)::bigint
  from public.creator_events ce
  where ce.created_at >= _from and ce.created_at <= _to
    and (not _hide_preview or ce.is_preview = false)
    and (_creator_id is null or ce.creator_id = _creator_id)
    and (_site_id is null or ce.site_id = _site_id);
end;
$$;

create or replace function public.analytics_timeseries(
  _from timestamptz,
  _to timestamptz,
  _granularity text default 'day',
  _creator_id uuid default null,
  _hide_preview boolean default true,
  _site_id text default null,
  _tz text default 'UTC'
)
returns table(bucket_ts timestamptz, views bigint, clicks bigint)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  if _granularity not in ('hour', 'day') then
    raise exception 'granularity must be hour or day';
  end if;
  return query
  with buckets as (
    select gs as bucket_ts
    from generate_series(
      date_trunc(_granularity, _from at time zone _tz) at time zone _tz,
      date_trunc(_granularity, _to   at time zone _tz) at time zone _tz,
      case when _granularity = 'hour' then interval '1 hour' else interval '1 day' end
    ) gs
  ),
  rolled as (
    select
      date_trunc(_granularity, ce.created_at at time zone _tz) at time zone _tz as bucket_ts,
      sum(case when ce.event_type = 'view' then 1 else 0 end) as views,
      sum(case when ce.event_type = 'click' then 1 else 0 end) as clicks
    from public.creator_events ce
    where ce.created_at >= _from and ce.created_at <= _to
      and (not _hide_preview or ce.is_preview = false)
      and (_creator_id is null or ce.creator_id = _creator_id)
      and (_site_id is null or ce.site_id = _site_id)
    group by 1
  )
  select b.bucket_ts, coalesce(r.views, 0)::bigint, coalesce(r.clicks, 0)::bigint
  from buckets b left join rolled r using (bucket_ts)
  order by b.bucket_ts;
end;
$$;

create or replace function public.analytics_top_creators(
  _from timestamptz,
  _to timestamptz,
  _limit int default 10,
  _hide_preview boolean default true,
  _site_id text default null
)
returns table(creator_id uuid, name text, slug text, image text, views bigint, unique_views bigint, clicks bigint, ctr int)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  with rolled as (
    select
      ce.creator_id,
      sum(case when ce.event_type = 'view' then 1 else 0 end)::bigint as views,
      count(distinct case when ce.event_type = 'view' then ce.visitor_id end)::bigint as unique_views,
      sum(case when ce.event_type = 'click' then 1 else 0 end)::bigint as clicks
    from public.creator_events ce
    where ce.created_at >= _from and ce.created_at <= _to
      and (not _hide_preview or ce.is_preview = false)
      and (_site_id is null or ce.site_id = _site_id)
    group by ce.creator_id
  )
  select
    r.creator_id, c.name, c.slug, nullif(c.image, '') as image,
    r.views, r.unique_views, r.clicks,
    case when r.views > 0 then round((r.clicks::numeric / r.views) * 100)::int else 0 end as ctr
  from rolled r
  join public.creators c on c.id = r.creator_id
  order by r.views desc, r.clicks desc
  limit greatest(_limit, 1);
end;
$$;

create or replace function public.analytics_sources(
  _from timestamptz,
  _to timestamptz,
  _creator_id uuid default null,
  _hide_preview boolean default true,
  _limit int default 12,
  _site_id text default null
)
returns table(source text, views bigint, unique_views bigint)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  select
    coalesce(nullif(ce.source, ''), 'direct') as source,
    sum(1)::bigint as views,
    count(distinct ce.visitor_id)::bigint as unique_views
  from public.creator_events ce
  where ce.event_type = 'view'
    and ce.created_at >= _from and ce.created_at <= _to
    and (not _hide_preview or ce.is_preview = false)
    and (_creator_id is null or ce.creator_id = _creator_id)
    and (_site_id is null or ce.site_id = _site_id)
  group by 1
  order by views desc
  limit greatest(_limit, 1);
end;
$$;

create or replace function public.analytics_countries(
  _from timestamptz,
  _to timestamptz,
  _creator_id uuid default null,
  _hide_preview boolean default true,
  _limit integer default 10,
  _site_id text default null
)
returns table(country text, country_name text, views bigint, rest_count bigint)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  with rolled as (
    select
      coalesce(nullif(ce.country, ''), '??') as c_code,
      coalesce(nullif(ce.country_name, ''), case when coalesce(ce.country, '') = '' then 'Unknown' else ce.country end) as c_name,
      sum(1)::bigint as v
    from public.creator_events ce
    where ce.event_type = 'view'
      and ce.created_at >= _from and ce.created_at <= _to
      and (not _hide_preview or ce.is_preview = false)
      and (_creator_id is null or ce.creator_id = _creator_id)
      and (_site_id is null or ce.site_id = _site_id)
    group by 1, 2
  ),
  ranked as (
    select c_code, c_name, v, row_number() over (order by v desc) as rn
    from rolled
  )
  select
    r.c_code, r.c_name, r.v,
    coalesce((select sum(v) from ranked where rn > greatest(_limit, 1)), 0)::bigint
  from ranked r
  where r.rn <= greatest(_limit, 1)
  order by r.v desc;
end;
$$;

create or replace function public.analytics_link_breakdown(
  _from timestamptz,
  _to timestamptz,
  _creator_id uuid default null,
  _hide_preview boolean default true,
  _site_id text default null
)
returns table(link_type text, clicks bigint)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  select
    case when ce.link_type in ('onlyfans', 'instagram', 'tiktok', 'telegram') then ce.link_type
         else 'other'
    end as link_type,
    sum(1)::bigint as clicks
  from public.creator_events ce
  where ce.event_type = 'click'
    and ce.created_at >= _from and ce.created_at <= _to
    and (not _hide_preview or ce.is_preview = false)
    and (_creator_id is null or ce.creator_id = _creator_id)
    and (_site_id is null or ce.site_id = _site_id)
  group by 1
  order by clicks desc;
end;
$$;

revoke all on function public.analytics_summary(timestamptz, timestamptz, uuid, boolean, text) from public;
revoke all on function public.analytics_timeseries(timestamptz, timestamptz, text, uuid, boolean, text, text) from public;
revoke all on function public.analytics_top_creators(timestamptz, timestamptz, int, boolean, text) from public;
revoke all on function public.analytics_sources(timestamptz, timestamptz, uuid, boolean, int, text) from public;
revoke all on function public.analytics_countries(timestamptz, timestamptz, uuid, boolean, integer, text) from public;
revoke all on function public.analytics_link_breakdown(timestamptz, timestamptz, uuid, boolean, text) from public;
grant execute on function public.analytics_summary(timestamptz, timestamptz, uuid, boolean, text) to authenticated;
grant execute on function public.analytics_timeseries(timestamptz, timestamptz, text, uuid, boolean, text, text) to authenticated;
grant execute on function public.analytics_top_creators(timestamptz, timestamptz, int, boolean, text) to authenticated;
grant execute on function public.analytics_sources(timestamptz, timestamptz, uuid, boolean, int, text) to authenticated;
grant execute on function public.analytics_countries(timestamptz, timestamptz, uuid, boolean, integer, text) to authenticated;
grant execute on function public.analytics_link_breakdown(timestamptz, timestamptz, uuid, boolean, text) to authenticated;

-- ---------------------------------------------------------------------------
-- Storage: one public-read policy, admin-gated writes. Object paths are
-- namespaced {site_id}/... by application convention.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('creator-media', 'creator-media', true)
on conflict (id) do nothing;

create policy "Public can read creator media"
  on storage.objects for select
  using (bucket_id = 'creator-media');
create policy "Admins can upload creator media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'creator-media' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can update creator media"
  on storage.objects for update to authenticated
  using (bucket_id = 'creator-media' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete creator media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'creator-media' and public.has_role(auth.uid(), 'admin'));

-- ---------------------------------------------------------------------------
-- Retention: keep raw events 30 days (only job — no orphans)
-- ---------------------------------------------------------------------------
create extension if not exists pg_cron;
select cron.schedule(
  'cleanup-creator-events-30d',
  '20 3 * * *',
  $$ delete from public.creator_events where created_at < now() - interval '30 days'; $$
);

-- ---------------------------------------------------------------------------
-- Seed: pilot site + universal languages
-- ---------------------------------------------------------------------------
insert into public.sites (id, domain, name, is_live)
values ('gr', 'greecefans.com', 'GreeceFans', false);

insert into public.languages (code, label, sort_order) values
  ('EL', 'Ελληνικά', 10),
  ('EN', 'English', 20),
  ('DE', 'Deutsch', 30),
  ('IT', 'Italiano', 40),
  ('FR', 'Français', 50),
  ('ES', 'Español', 60);

-- Starter taxonomy for the pilot site. Labels are provisional English/loanword
-- forms — the admin taxonomy editor is the place to localize them, and a
-- native Greek reviewer must sign them off before launch.
insert into public.tags (site_id, label, sort_order) values
  ('gr', 'Fitness', 10), ('gr', 'Lifestyle', 20), ('gr', 'Beach', 30),
  ('gr', 'Model', 40), ('gr', 'Alt', 50), ('gr', 'Tattoo', 60),
  ('gr', 'Travel', 70), ('gr', 'GFE', 80), ('gr', 'Cosplay', 90),
  ('gr', 'Studio', 100), ('gr', 'Yoga', 110), ('gr', 'Couple', 120);

insert into public.categories (site_id, label, sort_order) values
  ('gr', 'Fitness', 10), ('gr', 'Solo', 20), ('gr', 'Lifestyle', 30),
  ('gr', 'Bikini', 40), ('gr', 'Travel', 50), ('gr', 'Roleplay', 60),
  ('gr', 'Chat', 70), ('gr', 'GFE', 80), ('gr', 'Cosplay', 90),
  ('gr', 'Glamour', 100), ('gr', 'Studio', 110), ('gr', 'Couple', 120);
