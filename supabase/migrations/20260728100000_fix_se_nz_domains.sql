-- Point Sweden and New Zealand at the domains that were actually registered.
--
-- seed_no_se_be_sites and seed_au_nz_sites both said outright that the domains
-- were "placeholders until purchased". The purchases came in unhyphenated —
-- sverigefans.com and newzealandfans.com — while the placeholders here and in
-- src/tenants/{se,nz}.ts kept the hyphenated spelling, which was never
-- registered and never will be.
--
-- Left alone this is a live landmine rather than a cosmetic mismatch. The
-- placeholder is what a launch would have copied into wrangler.jsonc, and a
-- custom_domain route for a zone this account does not hold fails
-- `wrangler deploy` with error 10082 — which does not just fail the new
-- country, it blocks the deploy for every already-live site until the route is
-- removed. DEPLOY.md §D flags exactly this.
--
-- Both rows are still is_live=false and neither is routed, so nothing that
-- serves traffic changes here; this only stops the wrong name being carried
-- forward. The `sites` table also backs the track-event CORS allowlist and the
-- admin site switcher, so it has to agree with the tenant config.
--
-- Serbia is deliberately untouched: serbiafans.com is the intended domain and
-- is simply not registered yet.

update public.sites set domain = 'sverigefans.com'
  where id = 'se' and domain = 'sverige-fans.com';

update public.sites set domain = 'newzealandfans.com'
  where id = 'nz' and domain = 'newzealand-fans.com';
