-- contact_messages.messenger — the WhatsApp/Telegram the contact form now
-- requires.
--
-- NOT NULL DEFAULT '' rather than nullable: every other text column on this
-- table follows that convention (see `subject`), and it makes the column safe
-- to add to a live table without rewriting existing rows or breaking the
-- insert path that ships before/after this migration in either order.
--
-- '' therefore means "not collected" — every row written before the field
-- existed, plus every profile-submission row, which uses the same helper and
-- does not ask for a messenger. It does NOT mean "the visitor left it blank":
-- the contact form rejects an unreachable value client-side, so a blank from
-- that form never reaches here.
alter table public.contact_messages
  add column if not exists messenger text not null default '';

comment on column public.contact_messages.messenger is
  'WhatsApp number or Telegram username as typed by the sender. Required by the contact form; empty for profile submissions and for rows predating the field.';
