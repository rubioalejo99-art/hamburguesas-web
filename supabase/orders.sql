-- Burguermania: customer orders and cook/admin access.
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  delivery_method text not null check (delivery_method in ('pickup', 'delivery')),
  address text not null default '',
  payment_method text not null check (payment_method in ('cash', 'transfer')),
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) > 0),
  total numeric(10, 2) not null check (total >= 0),
  notes text not null default '',
  status text not null default 'pendiente' check (status in ('pendiente', 'en_preparacion', 'listo', 'cancelado')),
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_customer_not_blank check (length(trim(customer_name)) > 0),
  constraint orders_phone_not_blank check (length(trim(phone)) > 0),
  constraint orders_address_not_blank check (length(trim(address)) > 0)
);

create index if not exists orders_status_created_at_idx
  on public.orders (status, created_at);

alter table public.orders enable row level security;

grant insert on public.orders to anon, authenticated;
grant select, update on public.orders to authenticated;

drop policy if exists "customers_can_submit_orders" on public.orders;
create policy "customers_can_submit_orders"
on public.orders
for insert
to anon, authenticated
with check (status = 'pendiente' and is_demo = false);

drop policy if exists "team_can_read_orders" on public.orders;
create policy "team_can_read_orders"
on public.orders
for select
to authenticated
using (
  exists (
    select 1 from public.user_roles as role_record
    where role_record.user_id = (select auth.uid())
      and role_record.role in ('cocinero', 'admin')
  )
);

drop policy if exists "team_can_update_orders" on public.orders;
create policy "team_can_update_orders"
on public.orders
for update
to authenticated
using (
  exists (
    select 1 from public.user_roles as role_record
    where role_record.user_id = (select auth.uid())
      and role_record.role in ('cocinero', 'admin')
  )
)
with check (
  exists (
    select 1 from public.user_roles as role_record
    where role_record.user_id = (select auth.uid())
      and role_record.role in ('cocinero', 'admin')
  )
);

-- One training example for previewing the cook dashboard.
insert into public.orders (
  order_number, customer_name, phone, delivery_method, address, payment_method,
  items, total, notes, status, is_demo
)
select
  'DEMO-BUR-001', 'Cliente de ejemplo', '099 000 0000', 'pickup', 'Retiro en el local', 'cash',
  jsonb_build_array(
    jsonb_build_object('name', 'Clásica', 'quantity', 1, 'price', 6.50, 'toppings', jsonb_build_array()),
    jsonb_build_object('name', 'Aros de cebolla', 'quantity', 1, 'price', 3.75, 'toppings', jsonb_build_array()),
    jsonb_build_object('name', 'Cola', 'quantity', 1, 'price', 1.50, 'toppings', jsonb_build_array())
  ),
  11.75, 'Pedido de demostración para revisar el tablero de cocina.', 'pendiente', true
where not exists (select 1 from public.orders where is_demo = true);
