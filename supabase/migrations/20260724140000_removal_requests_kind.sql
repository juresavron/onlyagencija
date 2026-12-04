-- Make profile REPORTS first-class alongside removals. The public "Report
-- profile" link used to pre-fill the generic contact form, so reports landed
-- in Admin → Messages while removals went to the tracked Removals queue —
-- two adjacent profile-issue flows routed to different inboxes (and easily
-- confused, even by the operator). Reports now write removal_requests rows
-- tagged kind='report' and share the same handled-tracking admin queue.
--
-- default 'removal' keeps the already-deployed client (which doesn't send
-- kind) working unchanged; the check constraint bounds the value set.
alter table public.removal_requests
  add column if not exists kind text not null default 'removal';

do $$ begin
  alter table public.removal_requests
    add constraint removal_requests_kind_check check (kind in ('removal', 'report'));
exception when duplicate_object then null;
end $$;
