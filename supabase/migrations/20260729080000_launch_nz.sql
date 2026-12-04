-- Launch New Zealand. Mirrors live:true in src/tenants/nz.ts.
--
-- Gate status: 20 visible creators (bar 15 ✓), 2 populated cities — Auckland
-- and Wellington, both curated-registry entries with bespoke pack prose —
-- against the documented 3. Launched at the owner's explicit decision, the
-- same recorded-exception shape as Belgium; the data-gate floor (20/2) only
-- ratchets up. Routed only after the zone went Active (registrar nameservers
-- switched to Cloudflare's, confirmed by the deploy's zone probe). Sixth
-- member of the en same-language cluster.
update public.sites set is_live = true where id = 'nz';
