-- Promotion orders collect the whole profile up front.
--
-- Before this, an order carried a name, an email, a handle and a free-text
-- note — and everything an actual creator row needs (photos, age, city,
-- languages, categories, socials, subscription price, OnlyFans stats) had to
-- be chased by email AFTER the money arrived. That chase is the slowest part
-- of delivering a placement, and it happens at the worst possible moment: the
-- buyer has paid and is waiting. So the funnel now asks for all of it at order
-- time, and this table stores it verbatim next to the order it belongs to.
--
-- Deliberately NOT a creator row: an order is a request, not a published
-- profile, and half of these arrive on orders that are never paid. The
-- operator still creates the creator by hand in /admin — this is the intake
-- form for that, and every column maps 1:1 onto public.creators.
--
-- Everything is nullable/defaulted: existing rows predate the intake, agency
-- orders skip it (their scope is many creators, negotiated by email), and a
-- buyer who cannot find their subscriber count must still be able to order.

alter table public.promo_orders
  -- Public display name for the profile. The existing `name` is the BUYER
  -- (who gets invoiced); for an agency ordering on a creator's behalf, or a
  -- creator whose legal name is not her stage name, those differ.
  add column if not exists profile_name text not null default ''
    check (char_length(profile_name) <= 120),
  -- 18+ is a hard gate on this network, so the CHECK is a floor, not a hint.
  -- Null = not stated (agency orders, legacy rows).
  add column if not exists age int
    check (age is null or (age >= 18 and age <= 99)),
  add column if not exists city text not null default ''
    check (char_length(city) <= 120),
  -- Short "about you" in the creator's own words — the seed for the profile
  -- bio the operator (or copy-ai) expands into card + SEO copy.
  add column if not exists bio text not null default ''
    check (char_length(bio) <= 800),
  -- Public URLs in the order-uploads bucket; see the storage section below.
  add column if not exists photo_url text not null default ''
    check (char_length(photo_url) <= 500),
  add column if not exists cover_url text not null default ''
    check (char_length(cover_url) <= 500),
  add column if not exists instagram text not null default ''
    check (char_length(instagram) <= 200),
  add column if not exists tiktok text not null default ''
    check (char_length(tiktok) <= 200),
  add column if not exists telegram text not null default ''
    check (char_length(telegram) <= 200),
  add column if not exists twitter text not null default ''
    check (char_length(twitter) <= 200),
  -- Language CODEs and category IDs picked from the public taxonomies, so the
  -- operator pastes rather than interprets. Bounded because they arrive from
  -- an anonymous form.
  add column if not exists languages text[] not null default '{}'
    check (coalesce(array_length(languages, 1), 0) <= 12),
  add column if not exists categories text[] not null default '{}'
    check (coalesce(array_length(categories, 1), 0) <= 15),
  -- Subscription price in USD — OnlyFans bills in USD network-wide, and
  -- creators.price stores that raw USD figure. Not the order's price_eur.
  add column if not exists price_usd numeric
    check (price_usd is null or (price_usd >= 0 and price_usd <= 10000)),
  add column if not exists free_trial boolean not null default false,
  -- Free text on purpose: OnlyFans shows "12.4k", and many creators hide it.
  add column if not exists subscribers text not null default ''
    check (char_length(subscribers) <= 40),
  add column if not exists likes text not null default ''
    check (char_length(likes) <= 40),
  add column if not exists posts text not null default ''
    check (char_length(posts) <= 20),
  add column if not exists media_count text not null default ''
    check (char_length(media_count) <= 20),
  -- "Active since", as the YYYY-MM the creators.joined column expects.
  add column if not exists joined text not null default ''
    check (joined = '' or joined ~ '^\d{4}-\d{2}$');

comment on column public.promo_orders.profile_name is
  'Public display name for the profile — the buyer in `name` may be someone else.';
comment on column public.promo_orders.price_usd is
  'OnlyFans subscription price in USD (creators.price), not the order total.';
comment on column public.promo_orders.media_count is
  'Named media_count, not media: `media` collides with nothing here but reads as a type.';

-- ---------------------------------------------------------------------------
-- Intake uploads
-- ---------------------------------------------------------------------------
-- The buyer uploads her profile and cover photo from the funnel, cropped and
-- re-encoded to webp in the browser by the same cropper the admin uses — so
-- what lands here is already the exact aspect and size a creator row needs,
-- and the operator moves it across without a round trip.
--
-- A SEPARATE bucket from creator-media, because the writer is different:
-- creator-media is admin-only INSERT, and this one has to accept anonymous
-- writes. Keeping them apart means an abusive upload can never masquerade as
-- published creator media, and the bucket can be emptied wholesale without
-- touching the live profiles.
--
-- Abuse containment, in layers:
--   * 6 MB and image mime types only, enforced by the bucket itself;
--   * INSERT only for anon — no UPDATE, no DELETE, so an uploaded object
--     cannot be swapped out from under a URL the operator is looking at;
--   * NO anon SELECT policy. The bucket is public, so object URLs resolve for
--     the operator (and later for the published profile), but LISTING needs
--     SELECT — without it the bucket is not enumerable and the random-uuid
--     paths are the only way in. This is the same trade the creator-media
--     hardening pass settled on.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'order-uploads',
  'order-uploads',
  true,
  6291456,
  array['image/webp', 'image/jpeg', 'image/png']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Anyone can upload order media" on storage.objects;
create policy "Anyone can upload order media"
  on storage.objects for insert
  with check (bucket_id = 'order-uploads');

drop policy if exists "Admins can read order media" on storage.objects;
create policy "Admins can read order media"
  on storage.objects for select to authenticated
  using (bucket_id = 'order-uploads' and public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins can delete order media" on storage.objects;
create policy "Admins can delete order media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'order-uploads' and public.has_role(auth.uid(), 'admin'));
