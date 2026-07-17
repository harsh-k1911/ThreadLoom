-- Sellers profile linked 1:1 with auth.users
create table public.sellers (
  id uuid primary key references auth.users (id) on delete cascade,
  business_name text not null,
  whatsapp_number text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.sellers enable row level security;

create policy "Sellers can view own profile"
  on public.sellers
  for select
  using (auth.uid() = id);

create policy "Sellers can insert own profile"
  on public.sellers
  for insert
  with check (auth.uid() = id);

create policy "Sellers can update own profile"
  on public.sellers
  for update
  using (auth.uid() = id);

-- Create seller profile from signup metadata (works with or without email confirmation)
create or replace function public.handle_new_seller()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.sellers (id, business_name, whatsapp_number)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'business_name', ''),
    coalesce(new.raw_user_meta_data ->> 'whatsapp_number', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_seller();
