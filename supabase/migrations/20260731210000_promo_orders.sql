-- Promotion orders — the /advertise funnel's backend.
--
-- The network sells PLACEMENT it actually controls (featured listing on
-- chosen country sites, banner promotion, the managed-creator treatment),
-- not external outcomes it cannot guarantee. v1 checkout is order + invoice:
-- the funnel records the order, the operator sends payment instructions and
-- flips the status by hand in /admin/orders. An automated crypto processor
-- can replace the invoice step later without touching this table.
--
-- Status flow: new -> invoiced -> paid -> live (delivered) or cancelled.
create table public.promo_orders (
  id uuid primary key default gen_random_uuid(),
  -- Site the order was placed on (funnel exists on every domain).
  site_id text not null references public.sites (id),
  buyer_type text not null check (buyer_type in ('solo', 'agency')),
  package text not null
    check (package in ('starter', 'professional', 'elite', 'agency')),
  -- List price shown at order time, denormalized so later price edits never
  -- rewrite what a buyer actually agreed to.
  price_eur numeric not null check (price_eur >= 0),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 5 and 200),
  -- OnlyFans handle(s) / profile URL the buyer wants promoted.
  handle text not null check (char_length(handle) between 2 and 300),
  message text not null default '' check (char_length(message) <= 2000),
  status text not null default 'new'
    check (status in ('new', 'invoiced', 'paid', 'live', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table public.promo_orders enable row level security;

-- Public form: anon INSERT only, bounded by the CHECKs above and the same
-- rate-limit trigger the other public forms use. No anon SELECT — an order
-- is between the buyer and the operator.
create policy "Anyone can place an order"
  on public.promo_orders for insert
  with check (
    buyer_type in ('solo', 'agency')
    and package in ('starter', 'professional', 'elite', 'agency')
    and status = 'new'
  );

create policy "Admins can view orders"
  on public.promo_orders for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update orders"
  on public.promo_orders for update to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

drop trigger if exists trg_rate_limit_promo on public.promo_orders;
create trigger trg_rate_limit_promo
  before insert on public.promo_orders
  for each row execute function public.enforce_submission_rate_limit();

create index promo_orders_created_idx on public.promo_orders (created_at desc);
create index promo_orders_status_idx on public.promo_orders (status);
