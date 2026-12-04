-- Launch Australia. Mirrors live:true in src/tenants/au.ts.
--
-- Gate status: 20 visible creators across Sydney, Brisbane and the Gold Coast
-- — the first tenant to clear the full DEPLOY.md bar (>=15 across >=3 cities)
-- at launch time with no exception and no grandfathering. All three populated
-- cities are curated-registry entries with bespoke pack prose. Fifth member of
-- the en same-language cluster (gb, ie, sct, nz); the au pack was vetted as
-- editorially distinct in the 2026-07-28 audit.
update public.sites set is_live = true where id = 'au';
