-- ========================================================
-- ESQUEMA DE BASE DE DATOS SUPABASE - PASTELERÍA Y DULCERÍA ZITOS
-- Ejecutar este script en el SQL Editor de tu proyecto Supabase
-- ========================================================

-- 1. Habilitar extensión UUID
create extension if not exists "uuid-ossp";

-- 2. Tabla de Categorías de Productos
create table if not exists categories (
  id text primary key,
  name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

insert into categories (id, name) values
  ('Donas', 'Donas'),
  ('Combos', 'Combos'),
  ('Tortas y Postres', 'Tortas y Postres'),
  ('Bebidas', 'Bebidas')
on conflict (id) do nothing;

-- 3. Tabla de Productos (Vitrina y Precios)
create table if not exists products (
  id text primary key,
  name text not null,
  category text not null references categories(id) on delete cascade,
  price_usd numeric(10, 2) not null,
  stock integer not null default 0,
  min_stock integer not null default 5,
  unit text not null default 'und',
  emoji text default '🧁',
  image_url text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Tabla de Insumos y Materia Prima (Inventario de Cocina)
create table if not exists supplies (
  id text primary key,
  name text not null,
  stock numeric(10, 2) not null default 0,
  min_stock numeric(10, 2) not null default 5,
  unit text not null,
  cost_usd numeric(10, 2) not null,
  supplier text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Tabla de Clientes
create table if not exists customers (
  id text primary key,
  name text not null,
  phone text,
  orders_count integer default 0,
  total_spent_usd numeric(10, 2) default 0.00,
  favorite text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Tabla de Ventas (Tickets del POS)
create table if not exists sales (
  id text primary key,
  time text,
  customer_name text not null,
  order_type text default 'Retiro en tienda',
  payment_method text not null,
  total_usd numeric(10, 2) not null,
  items jsonb not null default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Tabla de Gastos Operativos
create table if not exists expenses (
  id text primary key,
  date text,
  concept text not null,
  category text not null,
  amount_usd numeric(10, 2) not null,
  method text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. Tabla de Encargos Especiales (Tortas de eventos / Bodas)
create table if not exists special_orders (
  id text primary key,
  customer text not null,
  phone text,
  detail text not null,
  delivery_date text,
  total_usd numeric(10, 2) not null,
  paid_usd numeric(10, 2) default 0.00,
  status text default 'En Horno',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Políticas RLS (Row Level Security) abiertas para demo o configurables con autenticación
alter table categories enable row level security;
alter table products enable row level security;
alter table supplies enable row level security;
alter table customers enable row level security;
alter table sales enable row level security;
alter table expenses enable row level security;
alter table special_orders enable row level security;

create policy "Permitir lectura publica de categorias" on categories for select using (true);
create policy "Permitir lectura publica de productos" on products for select using (true);
create policy "Permitir lectura publica de suministros" on supplies for select using (true);
create policy "Permitir lectura publica de clientes" on customers for select using (true);
create policy "Permitir lectura publica de ventas" on sales for select using (true);
create policy "Permitir lectura publica de gastos" on expenses for select using (true);
create policy "Permitir lectura publica de encargos" on special_orders for select using (true);

create policy "Permitir insercion anonima" on sales for insert with check (true);
