-- promo_orders.messenger — the WhatsApp/Telegram the /advertise funnel now
-- requires, matching contact_messages.messenger added in 20260808100000.
--
-- The reason is stronger here than on the contact form. A promo order's next
-- step is the operator sending payment instructions and then chasing an
-- invoice: a buyer reachable only by an address that bounces, or that lands in
-- a spam folder, is a paid order that quietly never completes. Email alone was
-- the whole contact surface for a transaction with money attached.
--
-- NOT NULL DEFAULT '' matches every other text column on this table and makes
-- the column safe to add to a live table in either deploy order. '' therefore
-- means "placed before the field existed" — the form rejects an unreachable
-- value, so no new order can arrive with it blank.
alter table public.promo_orders
  add column if not exists messenger text not null default '';

comment on column public.promo_orders.messenger is
  'WhatsApp number or Telegram username as typed by the buyer. Required by the /advertise form; empty only for orders placed before the field existed.';
