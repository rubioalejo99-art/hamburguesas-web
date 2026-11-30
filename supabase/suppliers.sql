-- Burguermania: supplier contacts and cook/admin access.
create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint suppliers_name_not_blank check (length(trim(name)) > 0),
  constraint suppliers_phone_not_blank check (length(trim(phone)) > 0)
);

create unique index if not exists suppliers_name_unique
  on public.suppliers (lower(name));

alter table public.suppliers enable row level security;

grant select, insert, update on public.suppliers to authenticated;

drop policy if exists "team_can_manage_suppliers" on public.suppliers;
create policy "team_can_manage_suppliers"
on public.suppliers
for all
to authenticated
using (
  exists (
    select 1
    from public.user_roles as role_record
    where role_record.user_id = (select auth.uid())
      and role_record.role in ('cocinero', 'admin')
  )
)
with check (
  exists (
    select 1
    from public.user_roles as role_record
    where role_record.user_id = (select auth.uid())
      and role_record.role in ('cocinero', 'admin')
  )
);
