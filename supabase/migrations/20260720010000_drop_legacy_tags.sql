-- Post-deploy cleanup for the tags→categories merge (20260719234500).
-- The deployed frontend no longer reads or writes tags anywhere, so the
-- empty artifacts can go. Apply only after that frontend deploy is live.
drop table public.tags;
alter table public.creators drop column tags;
