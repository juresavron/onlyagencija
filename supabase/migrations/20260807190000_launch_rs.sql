-- Launch Serbia, on the domain that was actually registered.
--
-- Two changes to one row, which have to land together:
--
-- 1. DOMAIN. seed_network_sites wrote 'serbiafans.com', matching the tenant
--    config. That name was never registered — the purchase came in as
--    srbijafans.com, the Serbian spelling ("Srbija"), which is delegated to
--    this account's Cloudflare nameservers. Same landmine se/nz carried before
--    7a0e677: the placeholder is what a launch copies into wrangler.jsonc, and
--    a custom_domain route for a zone the account does not hold fails
--    `wrangler deploy` with error 10082 — blocking the deploy for every
--    already-live site, not just the new one. DEPLOY.md §D flags exactly this.
--
--    The domain must be corrected here and not only in src/tenants/rs.ts: this
--    table backs the track-event CORS allowlist, so a stale value means the
--    edge function rejects every analytics beacon from the live origin, and it
--    backs the admin site switcher, which would offer a dead hostname.
--
-- 2. is_live. src/tenants/rs.ts flips to live:true in the same commit, and
--    data-gate.ts fails the deploy when the two disagree in either direction —
--    a half-flipped country either serves the 503 gate while the admin believes
--    it is live, or accepts analytics for a site the edge is still gating.
--
-- Serbia clears the §D.7 data bar on its own merits and is deliberately NOT
-- added to GRANDFATHERED: 17 visible creators across 3 cities with populated
-- rosters (beograd, novi-sad, nis), against a bar of 15 and 3. It is the first
-- country to launch at the full bar rather than under a recorded exception.
update public.sites
   set domain  = 'srbijafans.com',
       name    = 'SrbijaFans',
       is_live = true
 where id = 'rs';

-- Fail loudly rather than silently no-op if the row is missing or the update
-- did not take: a migration that "succeeds" while leaving is_live false ships
-- a deploy whose data gate then fails against a domain nobody has checked.
do $$
declare
  n int;
begin
  select count(*) into n
    from public.sites
   where id = 'rs' and domain = 'srbijafans.com' and is_live;
  if n <> 1 then
    raise exception
      'sites row for rs is not launched as expected (matched % rows)', n;
  end if;
end $$;
