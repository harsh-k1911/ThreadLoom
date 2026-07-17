create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.sellers (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  customer_phone text not null,
  code integer not null check (code > 0),
  created_at timestamptz not null default now()
);

create index if not exists leads_seller_id_idx on public.leads (seller_id);
create index if not exists leads_product_id_idx on public.leads (product_id);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

create policy "Sellers can view own leads"
  on public.leads
  for select
  using (auth.uid() = seller_id);
