-- Capture the removal_requests table in version control. It was created
-- out-of-band on the live project and was missing from the repo, so a fresh
-- environment rebuilt from these migrations would have lacked the table
-- entirely (breaking the public "request removal" flow and Admin → Removals).
-- Idempotent so it is a safe no-op against the existing project.
create table if not exists public.removal_requests (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites(id),
  name text not null,
  email text not null,
  profile_url text not null,
  message text not null default '',
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.removal_requests enable row level security;

-- Public capture: anyone may submit, bounded by length caps (defence in depth
-- alongside the client zod schema). No SELECT for anon — reads are admin-only.
drop policy if exists "Anyone can submit a removal request" on public.removal_requests;
create policy "Anyone can submit a removal request"
  on public.removal_requests for insert to anon, authenticated
  with check (
    char_length(name) between 1 and 100
    and char_length(email) between 3 and 255
    and char_length(profile_url) between 1 and 500
    and char_length(message) <= 2000
  );

drop policy if exists "Admins can view removal requests" on public.removal_requests;
create policy "Admins can view removal requests"
  on public.removal_requests for select to authenticated
  using (has_role(auth.uid(), 'admin'::app_role));

drop policy if exists "Admins can update removal requests" on public.removal_requests;
create policy "Admins can update removal requests"
  on public.removal_requests for update to authenticated
  using (has_role(auth.uid(), 'admin'::app_role));

drop policy if exists "Admins can delete removal requests" on public.removal_requests;
create policy "Admins can delete removal requests"
  on public.removal_requests for delete to authenticated
  using (has_role(auth.uid(), 'admin'::app_role));
