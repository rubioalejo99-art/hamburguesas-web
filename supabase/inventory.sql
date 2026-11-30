-- Burguermania: inventory table and cook/admin access.
create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  quantity numeric(12, 3) not null default 0 check (quantity >= 0),
  unit text not null,
  min_quantity numeric(12, 3) not null default 0 check (min_quantity >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint inventory_items_name_not_blank check (length(trim(name)) > 0),
  constraint inventory_items_unit_not_blank check (length(trim(unit)) > 0)
);

create unique index if not exists inventory_items_name_unique
  on public.inventory_items (lower(name));

alter table public.inventory_items enable row level security;

grant select, insert, update, delete on public.inventory_items to authenticated;

drop policy if exists "team_can_manage_inventory" on public.inventory_items;
create policy "team_can_manage_inventory"
on public.inventory_items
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
