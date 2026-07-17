alter table public.leads
  add column if not exists status text not null default 'new';

alter table public.leads
  drop column if exists code;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'leads_status_check'
  ) then
    alter table public.leads
      add constraint leads_status_check
      check (status in ('new', 'contacted', 'converted'));
  end if;
end $$;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'leads'
      and policyname = 'Sellers can update own leads'
  ) then
    create policy "Sellers can update own leads"
      on public.leads
      for update
      using (auth.uid() = seller_id)
      with check (auth.uid() = seller_id);
  end if;
end $$;
