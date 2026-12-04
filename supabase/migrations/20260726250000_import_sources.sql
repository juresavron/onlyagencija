-- Per-country scrape configuration, plus ONE scheduler that runs whatever is
-- due.
--
-- Deliberately not 19 cron jobs. pg_cron entries live in the database, not in
-- version control, so nineteen of them drift silently and changing a schedule
-- means editing nineteen rows by hand; adding country #20 would mean writing
-- SQL. One job over a config table gives the same per-country control — its own
-- keywords, filters, cadence, on/off — with one moving part, and the config is
-- editable from the admin instead of psql.
--
-- The scraper has NO geo filter (its input schema offers searchMode, keywords
-- and engagement thresholds only), so a country is expressed as a KEYWORD SET.
-- `site_id` is the country those keywords are aimed at, and it pre-fills the
-- reviewer's dropdown — it is a suggestion carried through to review, never an
-- automatic assignment.

create table if not exists public.import_sources (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id) on delete cascade,
  label text not null,

  -- Actor input. Mirrors the published input schema.
  search_mode text not null default 'query'
    check (search_mode in ('query', 'new', 'top')),
  keywords text[] not null default '{}',
  max_results int not null default 100 check (max_results between 1 and 500),
  require_instagram boolean not null default false,
  free_only boolean not null default false,
  min_subscribers int,
  max_subscribers int,
  max_likes int,
  sort_by text not null default 'likes',
  sort_order text not null default 'descending',

  -- Cadence. Every run costs money (~$1 per 100 results), so the default is
  -- off and a schedule is always an explicit choice.
  frequency text not null default 'off'
    check (frequency in ('off', 'daily', 'weekly', 'monthly')),
  enabled boolean not null default true,

  last_run_at timestamptz,
  last_status text,
  last_inserted int,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists import_sources_due_idx
  on public.import_sources (enabled, frequency, last_run_at);

create trigger import_sources_updated_at
  before update on public.import_sources
  for each row execute function public.update_updated_at_column();

alter table public.import_sources enable row level security;

drop policy if exists "Admins manage import sources" on public.import_sources;
create policy "Admins manage import sources"
  on public.import_sources for all
  to authenticated
  using (has_role(auth.uid(), 'admin'::app_role))
  with check (has_role(auth.uid(), 'admin'::app_role));

-- ---------------------------------------------------------------------------
-- Scheduler
--
-- Reads the service-role key from Vault rather than embedding it: the function
-- body is readable by anyone who can inspect pg_proc, and a key pasted into a
-- migration is a key committed to git.
-- ---------------------------------------------------------------------------
create or replace function public.run_due_import_sources()
returns int
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  fn_url text;
  key text;
  s record;
  ran int := 0;
begin
  select decrypted_secret into key
    from vault.decrypted_secrets where name = 'service_role_key' limit 1;
  select decrypted_secret into fn_url
    from vault.decrypted_secrets where name = 'functions_base_url' limit 1;
  -- No secrets configured = scheduling is not set up yet. Do nothing quietly
  -- rather than erroring hourly in the cron log.
  if key is null or fn_url is null then
    return 0;
  end if;

  for s in
    select * from public.import_sources
     where enabled
       and frequency <> 'off'
       and (
         last_run_at is null
         or (frequency = 'daily'   and last_run_at < now() - interval '1 day')
         or (frequency = 'weekly'  and last_run_at < now() - interval '7 days')
         or (frequency = 'monthly' and last_run_at < now() - interval '30 days')
       )
     -- One source per tick. A tick that fires twenty paid actor runs at once
     -- is a surprise invoice; spreading them costs nothing but wall-clock.
     order by last_run_at nulls first
     limit 1
  loop
    perform net.http_post(
      url := fn_url || '/import-apify',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer ' || key
      ),
      body := jsonb_build_object('sourceId', s.id)
    );
    -- Stamped BEFORE the response returns: net.http_post is async, and a
    -- source that is not marked as attempted would be picked again on the
    -- next tick and paid for twice.
    update public.import_sources
       set last_run_at = now(), last_status = 'dispatched'
     where id = s.id;
    ran := ran + 1;
  end loop;

  return ran;
end;
$$;

revoke all on function public.run_due_import_sources() from public, anon, authenticated;

-- Hourly. The per-source frequency decides what actually runs; this only
-- decides how often the queue is looked at.
select cron.schedule(
  'run-due-import-sources',
  '23 * * * *',
  $$select public.run_due_import_sources()$$
);
