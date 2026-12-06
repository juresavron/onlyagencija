-- Apply only to the dedicated Onlyagency project. No browser role can read
-- drafts or write articles. Public delivery is a server-selected snapshot.
begin;
create table if not exists public.onlyagencija_blog_posts (
  id uuid primary key default gen_random_uuid(),
  market text not null check (market in ('global','argentina','spain','ukraine','romania','portugal','poland','greece','united-kingdom')),
  slug text not null check (length(slug) between 3 and 100 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  revision bigint not null default 0 check (revision >= 0),
  draft jsonb not null,
  published jsonb,
  published_at timestamptz,
  published_updated_at timestamptz,
  published_revision bigint,
  created_at timestamptz not null default statement_timestamp(),
  updated_at timestamptz not null default statement_timestamp(),
  updated_by uuid not null,
  unique (market,slug),
  check (jsonb_typeof(draft) = 'object' and draft->>'market' = market and draft->>'slug' = slug),
  check (published is null or (jsonb_typeof(published) = 'object' and published->>'market' = market and published->>'slug' = slug)),
  check (draft ?& array['market','slug','title','description','excerpt','sections','relatedGuides','relatedServices']),
  check (published is null or (published_at is not null and published_updated_at is not null)),
  check ((published is null) = (published_revision is null))
);
alter table public.onlyagencija_blog_posts enable row level security;
revoke all on public.onlyagencija_blog_posts from public, anon, authenticated, service_role;
grant select,insert,update on public.onlyagencija_blog_posts to service_role;
create index if not exists onlyagencija_blog_published_market
  on public.onlyagencija_blog_posts (market,published_at desc,id) where published is not null;
create unique index if not exists onlyagencija_blog_published_translation
  on public.onlyagencija_blog_posts (market,(published->>'translationKey'))
  where published is not null and published->>'translationKey' is not null;

create or replace function public.onlyagencija_blog_revision()
returns trigger language plpgsql security invoker set search_path = pg_catalog as $function$
begin
  if tg_op = 'INSERT' then
    if new.revision <> 0 then raise exception 'Initial article revision must be zero' using errcode = '23514'; end if;
    new.created_at := statement_timestamp();
  else
    if new.market <> old.market or new.slug <> old.slug or new.created_at <> old.created_at then
      raise exception 'Article market, URL and creation time are immutable' using errcode = '23514';
    end if;
    if new.revision <> old.revision + 1 then raise exception 'Article revision must advance once' using errcode = '23514'; end if;
  end if;
  new.updated_at := statement_timestamp();
  if new.published is null then
    new.published_revision := null;
    if tg_op = 'INSERT' then new.published_at := null; new.published_updated_at := null;
    else new.published_at := old.published_at; new.published_updated_at := old.published_updated_at; end if;
  elsif tg_op = 'INSERT' then
    new.published_at := statement_timestamp(); new.published_updated_at := statement_timestamp();
    new.published_revision := new.revision;
  elsif new.published is distinct from old.published then
    new.published_at := coalesce(old.published_at,statement_timestamp());
    new.published_updated_at := statement_timestamp();
    new.published_revision := new.revision;
  else
    new.published_at := old.published_at; new.published_updated_at := old.published_updated_at;
    if new.published_revision is distinct from new.revision then new.published_revision := old.published_revision; end if;
  end if;
  return new;
end;
$function$;
revoke all on function public.onlyagencija_blog_revision() from public,anon,authenticated;
grant execute on function public.onlyagencija_blog_revision() to service_role;
drop trigger if exists onlyagencija_blog_revision on public.onlyagencija_blog_posts;
create trigger onlyagencija_blog_revision before insert or update on public.onlyagencija_blog_posts
  for each row execute function public.onlyagencija_blog_revision();
commit;
