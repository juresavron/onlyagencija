-- Onlyagencija's standalone intake schema. Apply ONLY this migration to the
-- agency project; the other migrations belong to the Onlyworld reference.
begin;

create table if not exists public.onlyagencija_applications (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique
    constraint onlyagencija_applications_reference_format
    check (reference ~ '^OA-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'),
  created_at timestamptz not null default now(),
  status text not null default 'new'
    constraint onlyagencija_applications_status_allowed
    check (status in ('new', 'reviewing', 'contacted', 'closed')),
  name text not null,
  email text not null,
  market text not null
    constraint onlyagencija_applications_market_allowed
    check (market in (
      'argentina', 'spain', 'ukraine', 'romania',
      'portugal', 'poland', 'greece', 'united-kingdom'
    )),
  profile_url text,
  message text,
  consent boolean not null
    constraint onlyagencija_applications_consent_required
    check (consent is true),
  photos jsonb not null default '[]'::jsonb
    constraint onlyagencija_applications_photos_array_max_three
    check (
      case when jsonb_typeof(photos) = 'array'
        then jsonb_array_length(photos) <= 3
        else false
      end
    )
);

alter table public.onlyagencija_applications enable row level security;

-- No public/anon/authenticated policies. The server's service_role bypasses
-- RLS, while clients have neither a policy nor table privileges.
revoke all on table public.onlyagencija_applications
  from public, anon, authenticated, service_role;
grant select, insert, update, delete on table public.onlyagencija_applications
  to service_role;

-- Reapplying repairs bucket privacy and limits without deleting any objects.
insert into storage.buckets (
  id, name, public, file_size_limit, allowed_mime_types
) values (
  'onlyagencija-application-photos',
  'onlyagencija-application-photos',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']::text[]
)
on conflict (id) do update set
  name = excluded.name,
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Deny this bucket even when an existing permissive client policy covers all
-- objects. Unrelated buckets keep their current policies and access behavior.
do $onlyagencija_storage_boundary$
begin
  if exists (
    select 1 from pg_policy
    where polrelid = 'storage.objects'::regclass
      and polname = 'onlyagencija_application_photos_server_only'
      and (polpermissive or polcmd <> '*')
  ) then
    raise exception 'onlyagencija_application_photos_server_only must be a restrictive ALL policy';
  end if;

  if not exists (
    select 1 from pg_policy
    where polrelid = 'storage.objects'::regclass
      and polname = 'onlyagencija_application_photos_server_only'
  ) then
    create policy onlyagencija_application_photos_server_only
      on storage.objects as restrictive for all to anon, authenticated
      using (bucket_id <> 'onlyagencija-application-photos')
      with check (bucket_id <> 'onlyagencija-application-photos');
  end if;
end;
$onlyagencija_storage_boundary$;

alter policy onlyagencija_application_photos_server_only on storage.objects
  to anon, authenticated
  using (bucket_id <> 'onlyagencija-application-photos')
  with check (bucket_id <> 'onlyagencija-application-photos');

-- No permissive client policies are added. Supabase service_role retains its
-- RLS bypass; all attachment access goes through the trusted server.
commit;
