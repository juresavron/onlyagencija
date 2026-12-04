-- Throttle anon inserts into the public-writable forms (contact_messages,
-- removal_requests). These accept direct anon inserts (bounded only by RLS
-- length caps), so without a rate limit an attacker could flood them. A
-- BEFORE INSERT trigger enforces a per-email limit and a per-table burst
-- ceiling. SECURITY DEFINER because the trigger must count rows in tables that
-- anon cannot SELECT; search_path pinned and identifiers/values are quoted /
-- parameterized, so it is injection-safe. Thresholds sit far above any real
-- usage of these low-volume forms.
create or replace function public.enforce_submission_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recent_total int;
  recent_email int;
begin
  execute format(
    'select count(*) from public.%I where created_at > now() - interval ''1 minute''',
    tg_table_name
  ) into recent_total;
  if recent_total >= 30 then
    raise exception 'rate_limited: too many submissions right now, please try again shortly'
      using errcode = 'check_violation';
  end if;

  execute format(
    'select count(*) from public.%I where email = $1 and created_at > now() - interval ''10 minutes''',
    tg_table_name
  ) into recent_email using new.email;
  if recent_email >= 3 then
    raise exception 'rate_limited: too many submissions from this email, please try again later'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_rate_limit_contact on public.contact_messages;
create trigger trg_rate_limit_contact
  before insert on public.contact_messages
  for each row execute function public.enforce_submission_rate_limit();

drop trigger if exists trg_rate_limit_removal on public.removal_requests;
create trigger trg_rate_limit_removal
  before insert on public.removal_requests
  for each row execute function public.enforce_submission_rate_limit();
