-- Analytics events must be written ONLY by the track-event edge function
-- (service_role), which enforces origin allowlisting, bot filtering, preview
-- dropping, source normalization and length caps. The permissive anon/
-- authenticated INSERT policy let a client POST straight to PostgREST and
-- bypass every one of those controls (analytics poisoning + unbounded text
-- inserts into unbounded columns). service_role bypasses RLS and keeps its
-- own grant, so the edge function is unaffected; the browser client only ever
-- SELECTs this table (admin dashboard, behind an admin-only SELECT policy).
drop policy if exists "Anyone can insert valid events" on public.creator_events;
revoke insert on public.creator_events from anon;
revoke insert on public.creator_events from authenticated;
