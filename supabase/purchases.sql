-- Burguermania: purchase log linked to suppliers and inventory.
create table if not exists public.purchase_records (
  id uuid primary key default gen_random_uuid(),
  purchase_date date not null default current_date,
  supplier_id uuid not null references public.suppliers(id) on delete restrict,
  inventory_item_id uuid not null references public.inventory_items(id) on delete restrict,
  quantity numeric(12, 3) not null check (quantity > 0),
  amount numeric(12, 2) not null check (amount >= 0),
  received boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists purchase_records_date_idx
  on public.purchase_records (purchase_date desc);
create index if not exists purchase_records_supplier_idx
  on public.purchase_records (supplier_id);
create index if not exists purchase_records_inventory_item_idx
  on public.purchase_records (inventory_item_id);

alter table public.purchase_records enable row level security;

grant select, insert, update on public.purchase_records to authenticated;

drop policy if exists "team_can_manage_purchase_records" on public.purchase_records;
create policy "team_can_manage_purchase_records"
on public.purchase_records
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
