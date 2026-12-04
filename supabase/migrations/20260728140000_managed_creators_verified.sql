-- Managed creators are verified.
--
-- A managed creator is someone the operator represents and holds the account
-- details for, so the verified badge is the one claim they can actually
-- confirm — yet 17 of 19 managed rows carried verified=false while all 376
-- non-managed rows carried true, which is exactly backwards.
--
-- The creation wizard now defaults the switch to true to match
-- (src/routes/admin.managed.tsx); it remains a switch, for the rare account
-- that genuinely lacks the badge.
update public.creators
   set verified = true
 where is_managed
   and verified = false;
