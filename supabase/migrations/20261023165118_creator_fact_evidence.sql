-- Evidence is opt-in. Existing verification flags never become fabricated checks.
alter table public.creators
  add column fact_evidence jsonb not null default '{}'::jsonb;

-- New rows must not acquire an unsupported reply-time promise. Legacy values
-- remain stored, but public reads require independent responseTime evidence.
alter table public.creators alter column response_time set default '';


comment on column public.creators.fact_evidence is
  'Independent source/date checks for identity, location, price, trial and response time. Empty means unverified; legacy verified is not evidence.';

create or replace function public.creator_evidence_source(input_url text)
returns text
language plpgsql immutable security invoker
set search_path = public, pg_temp
as $$
declare
  v text;
begin
  v := lower(rtrim(split_part(split_part(btrim(coalesce(input_url, '')), '?', 1), '#', 1), '/'));
  v := regexp_replace(v, '^https://www\.', 'https://');
  v := regexp_replace(v, '^https://telegram\.me/', 'https://t.me/');
  if v ~ '^https://onlyfans\.com/[a-z0-9_.-]+$'
    or v ~ '^https://instagram\.com/[a-z0-9_.]+$'
    or v ~ '^https://tiktok\.com/@[a-z0-9_.]+$'
    or v ~ '^https://t\.me/[a-z0-9_]+$'
  then return v;
  end if;
  return null;
end;
$$;

create or replace function public.validate_creator_fact_evidence()
returns trigger
language plpgsql security invoker
set search_path = public, pg_temp
as $$
declare
  fact text;
  entry jsonb;
  checked timestamptz;
  source text;
  sources text[];
  country text;
begin
  if jsonb_typeof(new.fact_evidence) is distinct from 'object' then
    raise exception using errcode = '22023', message = 'Fact checks must be an object.';
  end if;

  -- Every writer, including imports, invalidates checks of changed facts.
  -- Save edited details first; record a new source check in a separate save.
  if tg_op = 'UPDATE' then
    if row(new.handle, new.profile_url, new.instagram, new.tiktok, new.telegram)
      is distinct from row(old.handle, old.profile_url, old.instagram, old.tiktok, old.telegram)
    then new.fact_evidence := '{}'::jsonb;
    else
      if row(new.name, new.age, new.image) is distinct from row(old.name, old.age, old.image)
      then new.fact_evidence := new.fact_evidence - 'identity'; end if;
      if row(new.city, new.city_slug, new.site_id) is distinct from row(old.city, old.city_slug, old.site_id)
      then new.fact_evidence := new.fact_evidence - 'location'; end if;
      if row(new.price, new.price_full) is distinct from row(old.price, old.price_full)
      then new.fact_evidence := new.fact_evidence - 'price'; end if;
      if new.free_trial is distinct from old.free_trial
      then new.fact_evidence := new.fact_evidence - 'freeTrial'; end if;
      if new.response_time is distinct from old.response_time
      then new.fact_evidence := new.fact_evidence - 'responseTime'; end if;
    end if;
  end if;

  sources := array_remove(array[
    public.creator_evidence_source(case when btrim(coalesce(new.profile_url, '')) <> '' then new.profile_url else 'https://onlyfans.com/' || ltrim(coalesce(new.handle, ''), '@') end),
    public.creator_evidence_source(case when new.instagram ~* '^https://' then new.instagram else 'https://instagram.com/' || ltrim(coalesce(new.instagram, ''), '@') end),
    public.creator_evidence_source(case when new.tiktok ~* '^https://' then new.tiktok else 'https://tiktok.com/@' || ltrim(coalesce(new.tiktok, ''), '@') end),
    public.creator_evidence_source(case when new.telegram ~* '^https://' then new.telegram else 'https://t.me/' || ltrim(coalesce(new.telegram, ''), '@') end)
  ], null);

  for fact, entry in select key, value from jsonb_each(new.fact_evidence) loop
    if fact <> all(array['identity', 'location', 'price', 'freeTrial', 'responseTime'])
      or jsonb_typeof(entry) is distinct from 'object'
    then raise exception using errcode = '22023', message = 'Unsupported creator fact check.';
    end if;
    if exists (select 1 from jsonb_object_keys(entry) as keys(k) where
      (fact = 'location' and k <> all(array['sourceUrl', 'checkedAt', 'countryBasis', 'countryCode'])) or
      (fact <> 'location' and k <> all(array['sourceUrl', 'checkedAt'])))
    then raise exception using errcode = '22023', message = 'Unsupported fields in creator fact check.';
    end if;
    if jsonb_typeof(entry->'sourceUrl') is distinct from 'string'
      or jsonb_typeof(entry->'checkedAt') is distinct from 'string'
    then raise exception using errcode = '22023', message = 'Each fact check needs a source URL and check date.';
    end if;
    source := public.creator_evidence_source(entry->>'sourceUrl');
    if source is null or not (source = any(sources)) then
      raise exception using errcode = '22023', message = 'Fact check source must match one of this creator''s saved official profile links.';
    end if;
    if (entry->>'checkedAt') !~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$' then
      raise exception using errcode = '22023', message = 'Fact check date must be a valid UTC timestamp.';
    end if;
    begin checked := (entry->>'checkedAt')::timestamptz;
    exception when others then
      raise exception using errcode = '22023', message = 'Fact check date must be valid.';
    end;
    if checked > clock_timestamp() then
      raise exception using errcode = '22023', message = 'Fact check date cannot be in the future.';
    end if;
    if fact = 'location' then
      if coalesce(entry->>'countryBasis', '') <> all(array['nationality', 'residency', 'international']) then
        raise exception using errcode = '22023', message = 'Location evidence must state nationality, residency or international basis.';
      end if;
      country := upper(btrim(coalesce(entry->>'countryCode', '')));
      if (country = '' and entry->>'countryBasis' <> 'international')
        or (country <> '' and not (country = any(string_to_array('AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW', ' ')))) then
        raise exception using errcode = '22023', message = 'Location evidence needs a source-supported two-letter country code.';
      end if;
      if country <> '' then entry := jsonb_set(entry, '{countryCode}', to_jsonb(country)); end if;
    end if;
    entry := jsonb_set(entry, '{sourceUrl}', to_jsonb(source));
    new.fact_evidence := jsonb_set(new.fact_evidence, array[fact], entry);
  end loop;
  return new;
end;
$$;

create trigger creators_fact_evidence_guard
before insert or update on public.creators
for each row execute function public.validate_creator_fact_evidence();

-- Existing table RLS continues to govern reads/writes. No new public grants,
-- privileged functions, source checks or verification claims are backfilled.
