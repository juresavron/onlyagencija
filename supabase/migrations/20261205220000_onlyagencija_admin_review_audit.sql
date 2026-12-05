-- PREPARED ONLY: apply to the dedicated agency project after review.
-- Does not provision users, grant admin membership or open public intake.
begin;

alter table public.onlyagencija_applications
  add column if not exists updated_at timestamptz,
  add column if not exists revision bigint not null default 0,
  add column if not exists status_updated_by uuid;

-- Existing rows retain updated_at=NULL: no historical review time is invented.
-- Future status edits receive a real statement timestamp and revision.
do $constraint$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.onlyagencija_applications'::regclass
      and conname = 'onlyagencija_applications_revision_nonnegative'
  ) then
    alter table public.onlyagencija_applications
      add constraint onlyagencija_applications_revision_nonnegative check (revision >= 0);
  end if;
end;
$constraint$;

create table if not exists public.onlyagencija_application_status_audit (
  application_id uuid not null references public.onlyagencija_applications(id) on delete cascade,
  revision bigint not null check (revision > 0),
  previous_status text not null check (previous_status in ('new', 'reviewing', 'contacted', 'closed')),
  status text not null check (status in ('new', 'reviewing', 'contacted', 'closed')),
  actor_user_id uuid not null,
  changed_at timestamptz not null,
  primary key (application_id, revision),
  check (previous_status <> status)
);

alter table public.onlyagencija_application_status_audit enable row level security;
revoke all on public.onlyagencija_application_status_audit from public, anon, authenticated, service_role;
grant select, insert on public.onlyagencija_application_status_audit to service_role;

create or replace function public.onlyagencija_status_revision()
returns trigger language plpgsql set search_path = public as $function$
begin
  if new.status is distinct from old.status then
    if new.status_updated_by is null then
      raise exception 'An authenticated review actor is required' using errcode = '23514';
    end if;
    new.updated_at := statement_timestamp();
    new.revision := old.revision + 1;
  else
    -- Neither a no-op nor a direct revision/timestamp assignment fabricates a
    -- review event. The API only accepts status plus an expected revision.
    new.updated_at := old.updated_at;
    new.revision := old.revision;
    new.status_updated_by := old.status_updated_by;
  end if;
  return new;
end;
$function$;
revoke all on function public.onlyagencija_status_revision() from public, anon, authenticated;
grant execute on function public.onlyagencija_status_revision() to service_role;

create or replace function public.onlyagencija_status_audit()
returns trigger language plpgsql set search_path = public as $function$
begin
  if new.status is distinct from old.status then
    insert into public.onlyagencija_application_status_audit
      (application_id, revision, previous_status, status, actor_user_id, changed_at)
    values (new.id, new.revision, old.status, new.status, new.status_updated_by, new.updated_at);
  end if;
  return new;
end;
$function$;
revoke all on function public.onlyagencija_status_audit() from public, anon, authenticated;
grant execute on function public.onlyagencija_status_audit() to service_role;

drop trigger if exists onlyagencija_status_revision on public.onlyagencija_applications;
create trigger onlyagencija_status_revision
  before update on public.onlyagencija_applications
  for each row execute function public.onlyagencija_status_revision();

drop trigger if exists onlyagencija_status_audit on public.onlyagencija_applications;
create trigger onlyagencija_status_audit
  after update on public.onlyagencija_applications
  for each row execute function public.onlyagencija_status_audit();

-- Preserve the existing server-only application/photo boundary. No browser
-- policy or grant is created, and no unrelated table or bucket is changed.
commit;
