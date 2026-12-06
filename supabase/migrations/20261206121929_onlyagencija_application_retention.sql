-- Agency-only retention metadata. Apply only to the dedicated Onlyagency
-- project. Object deletion remains in the Storage API, never SQL.
begin;

create table if not exists public.onlyagencija_application_retention_state (
  id boolean primary key default true check (id),
  revision bigint not null default 0 check (revision >= 0),
  application_after_created_at timestamptz,
  application_after_id uuid,
  application_epoch_cutoff timestamptz,
  orphan_after_name text,
  orphan_epoch_cutoff timestamptz,
  last_run_at timestamptz,
  last_result jsonb not null default '{}'::jsonb
    check (jsonb_typeof(last_result) = 'object'),
  check ((application_after_created_at is null) = (application_after_id is null)),
  check (application_after_id is null or application_epoch_cutoff is not null),
  check (orphan_after_name is null or orphan_epoch_cutoff is not null),
  check (orphan_after_name is null or orphan_after_name ~
    '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$')
);

alter table public.onlyagencija_application_retention_state enable row level security;
revoke all on public.onlyagencija_application_retention_state
  from public, anon, authenticated, service_role;
grant select, update on public.onlyagencija_application_retention_state to service_role;
insert into public.onlyagencija_application_retention_state (id) values (true)
  on conflict (id) do nothing;

-- This invoker function adds no table privilege or RLS bypass. The service
-- role already has SELECT on these two tables; browser roles cannot execute it.
create or replace function public.onlyagencija_expired_orphan_photos(
  p_cutoff timestamptz,
  p_limit integer default 101,
  p_after text default null
)
returns table (name text)
language sql stable security invoker
set search_path = pg_catalog
as $function$
  select object.name
  from storage.objects as object
  where object.bucket_id = 'onlyagencija-application-photos'
    and p_cutoff is not null
    and object.created_at <= least(
      p_cutoff,
      pg_catalog.statement_timestamp() - interval '30 days'
    )
    and object.name ~
      '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$'
    and (p_after is null or object.name collate "C" > p_after collate "C")
    and not exists (
      select 1 from public.onlyagencija_applications as application
      where application.id = case
        when object.name ~
          '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/'
        then pg_catalog.split_part(object.name, '/', 1)::uuid
        else null
      end
    )
  order by object.name collate "C"
  limit least(greatest(coalesce(p_limit, 101), 1), 101);
$function$;

revoke all on function public.onlyagencija_expired_orphan_photos(timestamptz, integer, text)
  from public, anon, authenticated, service_role;
grant execute on function public.onlyagencija_expired_orphan_photos(timestamptz, integer, text)
  to service_role;

commit;
