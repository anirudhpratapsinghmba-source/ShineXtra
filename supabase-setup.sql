-- ShineXtra Admin Dashboard — Supabase setup (Phase A)
-- Kaise chalaye: Supabase Dashboard -> SQL Editor -> ye pura file paste karke Run.
-- Admin login email shinextra.india@gmail.com pehle se set hai —
-- bina kuch badle pura file paste karke Run kar dein.

create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  product_title text not null check (char_length(product_title) between 1 and 300),
  items jsonb not null default '[]'::jsonb check (jsonb_typeof(items) = 'array'),
  customer_name text not null check (char_length(customer_name) between 1 and 120),
  business text check (business is null or char_length(business) <= 160),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email text check (email is null or char_length(email) <= 160),
  city text not null check (char_length(city) between 1 and 120),
  state text check (state is null or char_length(state) <= 120),
  pin text not null check (pin ~ '^[0-9]{6}$'),
  buyer_type text check (buyer_type is null or char_length(buyer_type) <= 120),
  delivery_preference text check (delivery_preference is null or char_length(delivery_preference) <= 160),
  notes text check (notes is null or char_length(notes) <= 1000),
  message text check (message is null or char_length(message) <= 4000),
  source text check (source is null or char_length(source) <= 60),
  status text not null default 'new'
    check (status in ('new','accepted','quotation_sent','dispatched','delivered','rejected')),
  quotation_price numeric(12,2) check (quotation_price is null or quotation_price >= 0),
  delivery_charge numeric(12,2) check (delivery_charge is null or delivery_charge >= 0),
  quotation_note text check (quotation_note is null or char_length(quotation_note) <= 500),
  accepted_at timestamptz,
  quotation_sent_at timestamptz,
  dispatched_at timestamptz,
  delivered_at timestamptz
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status, created_at desc);
create index if not exists orders_phone_idx on public.orders (phone);

create or replace function public.set_orders_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_orders_updated_at();

-- Security: RLS ON. Website (anon) sirf naya order INSERT kar sakti hai,
-- orders padh/update/delete bilkul nahi kar sakti.
alter table public.orders enable row level security;

revoke all on public.orders from anon;
revoke all on public.orders from authenticated;
grant insert on public.orders to anon;
grant select, update on public.orders to authenticated;

drop policy if exists "website can create new orders" on public.orders;
create policy "website can create new orders"
  on public.orders for insert to anon
  with check (status = 'new' and quotation_price is null and delivery_charge is null);

-- Sirf admin email wala login orders dekh aur update kar sakta hai.
-- >>> YAHAN apna dashboard login email likhein <<<
drop policy if exists "admin can read orders" on public.orders;
create policy "admin can read orders"
  on public.orders for select to authenticated
  using ((auth.jwt() ->> 'email') = 'shinextra.india@gmail.com');

drop policy if exists "admin can update orders" on public.orders;
create policy "admin can update orders"
  on public.orders for update to authenticated
  using ((auth.jwt() ->> 'email') = 'shinextra.india@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'shinextra.india@gmail.com');

-- Note: customer tracking ke liye anon SELECT jaan-boojh kar NAHI diya gaya
-- (warna koi bhi saare customers ka data padh sakta). Tracking page abhi
-- device par saved order + WhatsApp status se chalta hai. Live tracking
-- Phase B mein ek safe RPC (product + mobile match) se aayega.

-- Phase B migration (run once): payment method + address + safe tracking RPC
alter table public.orders add column if not exists payment_method text
  check (payment_method is null or payment_method in ('cod','online_link','upi_bank'));
alter table public.orders add column if not exists address text
  check (address is null or char_length(address) <= 400);

create or replace function public.order_status_lookup(p_phone text, p_product text default '')
returns table(product_title text, items jsonb, status text, payment_method text, created_at timestamptz)
language sql security definer set search_path = public as $$
  select o.product_title, o.items, o.status, o.payment_method, o.created_at
  from public.orders o
  where o.phone = p_phone
    and (coalesce(p_product,'') = '' or o.product_title ilike '%' || p_product || '%')
  order by o.created_at desc limit 1;
$$;
revoke all on function public.order_status_lookup(text,text) from public;
grant execute on function public.order_status_lookup(text,text) to anon;
