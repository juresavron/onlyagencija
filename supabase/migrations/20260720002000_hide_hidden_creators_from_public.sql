-- Hidden creators were readable by anyone through the API: the select
-- policy was using(true), so drafts and unpublished profiles were exposed
-- to anon REST queries even though the public UI filtered them out.
-- Public reads are now limited to visible profiles; admins keep full
-- access through the existing "Admins can manage creators" policy (RLS
-- policies are OR'd).
drop policy "Creators are publicly viewable" on public.creators;
create policy "Visible creators are publicly viewable"
  on public.creators for select
  using (is_visible);
