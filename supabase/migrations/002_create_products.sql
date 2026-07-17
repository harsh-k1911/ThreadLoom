create type public.product_status as enum ('in_stock', 'sold_out');

create table public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.sellers (id) on delete cascade,
  code integer not null check (code > 0),
  name text not null,
  price numeric(10, 2) not null check (price >= 0),
  sizes text[] not null check (
    array_length(sizes, 1) > 0
    and sizes <@ array['S', 'M', 'L', 'XL', 'XXL']::text[]
  ),
  stock integer not null default 0 check (stock >= 0),
  status public.product_status not null default 'in_stock',
  photo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (seller_id, code)
);

create index products_seller_id_idx on public.products (seller_id);
create index products_seller_id_code_idx on public.products (seller_id, code desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_products_updated_at
  before update on public.products
  for each row
  execute function public.set_updated_at();

alter table public.products enable row level security;

create policy "Sellers can view own products"
  on public.products
  for select
  using (auth.uid() = seller_id);

create policy "Sellers can insert own products"
  on public.products
  for insert
  with check (auth.uid() = seller_id);

create policy "Sellers can update own products"
  on public.products
  for update
  using (auth.uid() = seller_id)
  with check (auth.uid() = seller_id);

create policy "Sellers can delete own products"
  on public.products
  for delete
  using (auth.uid() = seller_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-photos',
  'product-photos',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp']
)
on conflict (id) do nothing;

create policy "Authenticated sellers can upload own product photos"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'product-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Authenticated sellers can update own product photos"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'product-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'product-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Authenticated sellers can delete own product photos"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'product-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
