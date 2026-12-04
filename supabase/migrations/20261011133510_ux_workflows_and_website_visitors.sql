begin;

-- Additive workflow metadata. Existing requests/orders keep their original state.
alter table public.contact_messages
  add column if not exists kind text not null default 'contact' check (kind in ('contact','submission')),
  add column if not exists submission jsonb,
  add column if not exists workflow_status text not null default 'new' check (workflow_status in ('new','in_progress','replied','archived')),
  add column if not exists internal_notes text not null default '',
  add column if not exists assigned_to uuid references auth.users(id),
  add column if not exists follow_up_at timestamptz,
  add column if not exists creator_id uuid references public.creators(id) on delete set null;

-- Public callers may supply intake, never an admin's decision or assignment.
create policy contact_intake_only on public.contact_messages as restrictive for insert to anon, authenticated
with check (
  workflow_status = 'new' and internal_notes = '' and assigned_to is null and follow_up_at is null and creator_id is null
  and (submission is null or (jsonb_typeof(submission) = 'object' and octet_length(submission::text) <= 8000))
);

alter table public.removal_requests
  add column if not exists creator_id uuid references public.creators(id) on delete set null,
  add column if not exists outcome text check (outcome in ('hidden','corrected','rejected')),
  add column if not exists resolution_note text,
  add column if not exists resolved_at timestamptz,
  add column if not exists resolved_by uuid references auth.users(id);
create policy removal_intake_only on public.removal_requests as restrictive for insert to anon, authenticated
with check (creator_id is null and outcome is null and resolution_note is null and resolved_at is null and resolved_by is null and handled = false);

alter table public.promo_orders
  add column if not exists creator_id uuid references public.creators(id) on delete set null,
  add column if not exists placement_url text,
  add column if not exists starts_at timestamptz,
  add column if not exists ends_at timestamptz,
  add column if not exists fulfilment_notes text not null default '',
  add constraint promo_placement_dates check (ends_at is null or (starts_at is not null and ends_at > starts_at));
create policy promo_intake_only on public.promo_orders as restrictive for insert to anon, authenticated
with check (creator_id is null and placement_url is null and starts_at is null and ends_at is null and fulfilment_notes = '');

create or replace function public.admin_convert_submission(_message_id uuid, _handle text)
returns uuid language plpgsql security invoker set search_path = public as $$
declare m public.contact_messages; cid uuid; h text;
begin
  perform public.assert_admin();
  select * into m from public.contact_messages where id = _message_id for update;
  if not found then raise exception 'Message not found'; end if;
  if m.creator_id is not null then return m.creator_id; end if;
  h := trim(both '@' from trim(_handle));
  if h !~ '^[a-zA-Z0-9_.-]{2,100}$' then raise exception 'Enter a valid profile handle'; end if;
  insert into public.creators(site_id, slug, name, handle, profile_url, city, city_slug, bio, bio_long, description, instagram, tiktok, subscribers, is_visible, verified)
  values (m.site_id, lower(replace(h,'.','-')), m.name, h, 'https://onlyfans.com/' || h,
    coalesce(m.submission->>'city','-'), '', coalesce(m.submission->>'bio',''), coalesce(m.submission->>'bio',''), '',
    coalesce(m.submission->>'instagram',''), coalesce(m.submission->>'tiktok',''), '', false, false)
  returning id into cid;
  update public.contact_messages set creator_id=cid, workflow_status='in_progress', read=true where id=m.id;
  return cid;
end $$;

create or replace function public.admin_resolve_removal(_request_id uuid, _creator_id uuid, _outcome text, _note text)
returns void language plpgsql security invoker set search_path = public as $$
declare r public.removal_requests; c public.creators;
begin
  perform public.assert_admin();
  if _outcome is null or _outcome not in ('hidden','corrected','rejected') or _note is null or length(trim(_note)) < 5 then raise exception 'Choose an outcome and add a resolution note'; end if;
  select * into r from public.removal_requests where id=_request_id for update;
  if not found then raise exception 'Request not found'; end if;
  if _creator_id is not null then
    select * into c from public.creators where id=_creator_id and site_id=r.site_id for update;
    if not found then raise exception 'Choose a creator from the request website'; end if;
  elsif _outcome <> 'rejected' then raise exception 'Choose the affected creator'; end if;
  if _outcome='hidden' then update public.creators set is_visible=false where id=c.id; end if;
  update public.removal_requests set creator_id=_creator_id, outcome=_outcome, resolution_note=trim(_note), resolved_at=now(), resolved_by=auth.uid(), handled=true where id=r.id;
end $$;

-- A status label is not proof of publication. Require reviewed delivery details.
create or replace function public.admin_complete_promotion(_order_id uuid, _creator_id uuid, _url text, _start timestamptz, _end timestamptz, _notes text)
returns void language plpgsql security invoker set search_path = public as $$
declare o public.promo_orders; c public.creators;
begin
  perform public.assert_admin();
  select * into o from public.promo_orders where id=_order_id for update;
  if not found then raise exception 'Order not found'; end if;
  if o.status <> 'paid' then raise exception 'Record payment before marking delivery live'; end if;
  select * into c from public.creators where id=_creator_id for share;
  if not found or not c.is_visible then raise exception 'Choose a published creator'; end if;
  if _url !~ '^https://[^ /]+' or length(trim(_notes)) < 10 then raise exception 'Add the public placement URL and describe the package delivered, including all sites'; end if;
  if _start is null or _end is null or _end <= _start or _start > now() or _end <= now() then raise exception 'The live placement must have an active start and end date'; end if;
  update public.promo_orders set creator_id=c.id, placement_url=_url, starts_at=_start, ends_at=_end, fulfilment_notes=trim(_notes), status='live' where id=o.id;
end $$;

create or replace function public.analytics_website_series(_from timestamptz, _to timestamptz, _hide_preview boolean default true, _site_id text default null, _granularity text default 'day', _tz text default 'UTC')
returns table(bucket_ts timestamptz, views bigint, visitors bigint)
language plpgsql stable security invoker set search_path=public as $$
begin
  perform public.assert_admin();
  if _granularity not in ('hour','day') or _to <= _from or _to-_from > interval '367 days' then raise exception 'Invalid analytics range'; end if;
  return query
  with buckets as (
    select generate_series(date_trunc(_granularity,_from at time zone _tz),date_trunc(_granularity,_to at time zone _tz),case when _granularity='hour' then interval '1 hour' else interval '1 day' end) as bucket
  ), hits as (
    select date_trunc(_granularity,pe.created_at at time zone _tz) as bucket, count(*) as views, count(distinct (pe.site_id,nullif(pe.visitor_id,''))) filter(where pe.visitor_id <> '') as visitors
    from public.page_events pe where pe.created_at >= _from and pe.created_at < _to and (_site_id is null or pe.site_id=_site_id) and (not _hide_preview or not pe.is_preview)
    group by 1
  ) select b.bucket at time zone _tz,coalesce(h.views,0),coalesce(h.visitors,0) from buckets b left join hits h using(bucket) where b.bucket at time zone _tz < _to order by b.bucket;
end $$;

create or replace function public.admin_order_totals(_site_id text default null)
returns table(status text, orders bigint, amount numeric)
language plpgsql stable security invoker set search_path=public as $$
begin
 perform public.assert_admin();
 return query select p.status,count(*),coalesce(sum(p.price_eur),0) from public.promo_orders p where _site_id is null or p.site_id=_site_id group by p.status
 union all select 'expired'::text,count(*),coalesce(sum(p.price_eur),0) from public.promo_orders p where p.status='live' and p.ends_at <= now() and (_site_id is null or p.site_id=_site_id);
end $$;

revoke all on function public.admin_convert_submission(uuid,text), public.admin_resolve_removal(uuid,uuid,text,text), public.admin_complete_promotion(uuid,uuid,text,timestamptz,timestamptz,text), public.analytics_website_series(timestamptz,timestamptz,boolean,text,text,text), public.admin_order_totals(text) from public,anon;
grant execute on function public.admin_convert_submission(uuid,text), public.admin_resolve_removal(uuid,uuid,text,text), public.admin_complete_promotion(uuid,uuid,text,timestamptz,timestamptz,text), public.analytics_website_series(timestamptz,timestamptz,boolean,text,text,text), public.admin_order_totals(text) to authenticated;
-- Distinct browsers are scoped by website; blank identifiers are not people.
create or replace function public.analytics_page_summary(_from timestamptz, _to timestamptz, _hide_preview boolean default true, _site_id text default null)
returns table(page_views bigint, unique_visitors bigint, home_views bigint, home_unique bigint)
language plpgsql stable security invoker set search_path=public as $$
begin
 perform public.assert_admin();
 return query select count(*), count(distinct (pe.site_id,pe.visitor_id)) filter(where pe.visitor_id <> ''),
 count(*) filter(where pe.page_type='home'), count(distinct (pe.site_id,pe.visitor_id)) filter(where pe.page_type='home' and pe.visitor_id <> '')
 from public.page_events pe where pe.created_at >= _from and pe.created_at < _to and (not _hide_preview or not pe.is_preview) and (_site_id is null or pe.site_id=_site_id);
end $$;
revoke all on function public.analytics_page_summary(timestamptz,timestamptz,boolean,text) from public,anon;
grant execute on function public.analytics_page_summary(timestamptz,timestamptz,boolean,text) to authenticated;

create index if not exists promo_orders_email_created on public.promo_orders(lower(trim(email)),created_at);
create or replace function public.admin_order_flags(_ids uuid[])
returns table(id uuid, sequence bigint, email_orders bigint, duplicates bigint)
language plpgsql stable security invoker set search_path=public as $$
begin
 perform public.assert_admin();
 if cardinality(_ids)>100 then raise exception 'At most 100 orders'; end if;
 return query select p.id,
 (select count(*) from public.promo_orders o where lower(trim(o.email))=lower(trim(p.email)) and (o.created_at,o.id)<=(p.created_at,p.id)),
 (select count(*) from public.promo_orders o where lower(trim(o.email))=lower(trim(p.email))),
 case when p.status='cancelled' then 1::bigint else (select count(*) from public.promo_orders o where lower(trim(o.email))=lower(trim(p.email)) and o.package=p.package and o.status<>'cancelled' and o.created_at between p.created_at-interval '1 hour' and p.created_at+interval '1 hour') end
 from public.promo_orders p where p.id=any(_ids);
end $$;
revoke all on function public.admin_order_flags(uuid[]) from public,anon;
grant execute on function public.admin_order_flags(uuid[]) to authenticated;

-- Keep a decision history when a request is reopened or a delivery is edited.
create table public.admin_workflow_events (
 id uuid primary key default gen_random_uuid(), subject_type text not null, subject_id uuid not null,
 actor_id uuid default auth.uid(), created_at timestamptz not null default now(), details jsonb not null
);
alter table public.admin_workflow_events enable row level security;
grant select,insert on public.admin_workflow_events to authenticated;
create policy workflow_events_read on public.admin_workflow_events for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy workflow_events_insert on public.admin_workflow_events for insert to authenticated with check (public.has_role(auth.uid(),'admin') and actor_id=auth.uid());
create index workflow_events_subject on public.admin_workflow_events(subject_type,subject_id,created_at desc);
create function public.record_admin_workflow_event() returns trigger language plpgsql security invoker set search_path=public as $$
declare n jsonb := to_jsonb(new); o jsonb := to_jsonb(old); details jsonb;
begin
 if tg_table_name='removal_requests' and (n->'handled' is distinct from o->'handled' or n->'resolution_note' is distinct from o->'resolution_note') then
  details := jsonb_build_object('handled',n->'handled','outcome',n->'outcome','note',n->'resolution_note');
 elsif tg_table_name='promo_orders' and n->'status' is distinct from o->'status' then
  details := jsonb_build_object('from',o->'status','to',n->'status','placement',n->'placement_url','starts_at',n->'starts_at','ends_at',n->'ends_at');
 elsif tg_table_name='contact_messages' and (n->'workflow_status' is distinct from o->'workflow_status' or n->'creator_id' is distinct from o->'creator_id') then
  details := jsonb_build_object('from',o->'workflow_status','to',n->'workflow_status','creator_id',n->'creator_id');
 end if;
 if details is not null then insert into public.admin_workflow_events(subject_type,subject_id,details) values(tg_table_name,new.id,details); end if;
 return new;
end $$;
create trigger audit_removal_resolution after update on public.removal_requests for each row execute function public.record_admin_workflow_event();
create trigger audit_order_status after update on public.promo_orders for each row execute function public.record_admin_workflow_event();
create trigger audit_message_workflow after update on public.contact_messages for each row execute function public.record_admin_workflow_event();

create function public.require_promotion_delivery() returns trigger language plpgsql security invoker set search_path=public as $$
begin
 if new.status='live' and old.status <> 'live' then
  if old.status <> 'paid' or new.creator_id is null or new.starts_at is null or new.ends_at is null or new.starts_at > now() or new.ends_at <= now() or coalesce(new.placement_url,'') !~ '^https://[^ /]+' or length(trim(new.fulfilment_notes))<10 then raise exception 'Confirm payment and active delivery details before marking live'; end if;
  if not exists(select 1 from public.creators where id=new.creator_id and is_visible) then raise exception 'The linked profile must be published'; end if;
 end if;
 return new;
end $$;
create trigger require_promotion_delivery before update on public.promo_orders for each row execute function public.require_promotion_delivery();
commit;
