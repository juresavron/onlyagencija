-- Hardening pass (from security advisors):
-- 1. Supabase default privileges grant anon EXECUTE directly — revoke it on
--    every sensitive function (revoking PUBLIC alone is not enough).
-- 2. Trigger/helper functions should not be callable via RPC at all.
-- 3. Public buckets serve object URLs without a SELECT policy; the broad
--    SELECT policy only enables bucket LISTING — drop it, keep admin reads.

revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
revoke execute on function public.assert_admin() from public, anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.update_updated_at_column() from public, anon, authenticated;

revoke execute on function public.analytics_summary(timestamptz, timestamptz, uuid, boolean, text) from public, anon;
revoke execute on function public.analytics_timeseries(timestamptz, timestamptz, text, uuid, boolean, text, text) from public, anon;
revoke execute on function public.analytics_top_creators(timestamptz, timestamptz, int, boolean, text) from public, anon;
revoke execute on function public.analytics_sources(timestamptz, timestamptz, uuid, boolean, int, text) from public, anon;
revoke execute on function public.analytics_countries(timestamptz, timestamptz, uuid, boolean, integer, text) from public, anon;
revoke execute on function public.analytics_link_breakdown(timestamptz, timestamptz, uuid, boolean, text) from public, anon;

-- Storage: object URLs on public buckets don't need SELECT; the broad policy
-- only enabled listing. Admins keep API-level read for management.
drop policy "Public can read creator media" on storage.objects;
create policy "Admins can read creator media"
  on storage.objects for select to authenticated
  using (bucket_id = 'creator-media' and public.has_role(auth.uid(), 'admin'));
