-- Maruthi Electronics admin catalogue schema
-- Run this in Supabase SQL Editor. Create your first user in Authentication first,
-- then grant admin access with the INSERT statement near the bottom.

create extension if not exists pgcrypto;

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  parent_id uuid references public.categories(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_no_self_parent check (parent_id is null or parent_id <> id)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text,
  image_url text not null,
  description text,
  category_id uuid not null references public.categories(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists categories_parent_id_idx on public.categories(parent_id);
create index if not exists products_category_id_idx on public.products(category_id);
create index if not exists products_name_idx on public.products using gin (to_tsvector('simple', name));

create or replace function public.is_store_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid()) and role = 'admin'
  );
$$;
revoke all on function public.is_store_admin() from public;
grant execute on function public.is_store_admin() to authenticated;

alter table public.user_roles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;

drop policy if exists "Admins can read roles" on public.user_roles;
create policy "Admins can read roles" on public.user_roles for select to authenticated using (public.is_store_admin());

drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories" on public.categories for select to anon, authenticated using (true);
drop policy if exists "Admins can insert categories" on public.categories;
create policy "Admins can insert categories" on public.categories for insert to authenticated with check (public.is_store_admin());
drop policy if exists "Admins can update categories" on public.categories;
create policy "Admins can update categories" on public.categories for update to authenticated using (public.is_store_admin()) with check (public.is_store_admin());
drop policy if exists "Admins can delete categories" on public.categories;
create policy "Admins can delete categories" on public.categories for delete to authenticated using (public.is_store_admin());

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products" on public.products for select to anon, authenticated using (true);
drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products" on public.products for insert to authenticated with check (public.is_store_admin());
drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products" on public.products for update to authenticated using (public.is_store_admin()) with check (public.is_store_admin());
drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products" on public.products for delete to authenticated using (public.is_store_admin());

-- Seed the requested 7 main categories. Safe to run more than once.
insert into public.categories (name, slug, parent_id) values
 ('Mobiles', 'mobiles', null),
 ('Laptops', 'laptops', null),
 ('Televisions', 'televisions', null),
 ('Home Appliances', 'home-appliances', null),
 ('Kitchen Appliances', 'kitchen-appliances', null),
 ('Audio', 'audio', null),
 ('Furniture', 'furniture', null)
on conflict (slug) do update set name = excluded.name;

-- Seed standard subcategories under their respective main categories.
insert into public.categories (name, slug, parent_id) values
 -- Mobiles
 ('Smartphones', 'smartphones', (select id from public.categories where slug = 'mobiles')),
 ('Tablets & iPads', 'tablets', (select id from public.categories where slug = 'mobiles')),
 -- Laptops
 ('All Laptops', 'all-laptops', (select id from public.categories where slug = 'laptops')),
 ('Gaming Laptops', 'gaming-laptops', (select id from public.categories where slug = 'laptops')),
 -- Televisions
 ('Smart TVs', 'smart-tvs', (select id from public.categories where slug = 'televisions')),
 ('OLED & QLED TVs', 'oled-tvs', (select id from public.categories where slug = 'televisions')),
 -- Home Appliances
 ('Washing Machines', 'washing-machines', (select id from public.categories where slug = 'home-appliances')),
 ('Refrigerators', 'refrigerators', (select id from public.categories where slug = 'home-appliances')),
 ('Air Conditioners', 'air-conditioners', (select id from public.categories where slug = 'home-appliances')),
 ('Iron Boxes', 'iron-boxes', (select id from public.categories where slug = 'home-appliances')),
 ('Vacuum Cleaners', 'vacuum-cleaners', (select id from public.categories where slug = 'home-appliances')),
 ('Trimmers & Grooming', 'trimmers', (select id from public.categories where slug = 'home-appliances')),
 ('Shavers & Trimmers', 'shavers', (select id from public.categories where slug = 'home-appliances')),
 -- Kitchen Appliances
 ('Blenders & Juicers', 'blenders', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Choppers', 'choppers', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Coffee Makers', 'coffee-makers', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Dosa Tawas & Pans', 'dosa-pan', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Kadai & Cookware', 'kadai-items', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Storage Containers', 'storage-containers', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Hot Boxes & Casseroles', 'hot-boxes', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Dinner Sets', 'dinner-sets', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Glassware', 'glassware', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Water Purifiers', 'water-purifiers', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Mixer Grinder', 'mixer-grinders', (select id from public.categories where slug = 'kitchen-appliances')),
 ('Microwave & OTG', 'microwave-otg', (select id from public.categories where slug = 'kitchen-appliances')),
 -- Audio
 ('Headphones & Earbuds', 'headphones', (select id from public.categories where slug = 'audio')),
 ('Speakers & Soundbars', 'speakers', (select id from public.categories where slug = 'audio')),
 -- Furniture
 ('All Furniture', 'all-furniture', (select id from public.categories where slug = 'furniture')),
 ('Living Room & Sofas', 'living-room', (select id from public.categories where slug = 'furniture')),
 ('Beds & Wardrobes', 'bedroom', (select id from public.categories where slug = 'furniture')),
 ('Office & Study Chairs', 'office-furniture', (select id from public.categories where slug = 'furniture')),
 ('Dining Sets & Tables', 'dining-tables', (select id from public.categories where slug = 'furniture'))
on conflict (slug) do update set name = excluded.name, parent_id = excluded.parent_id;

-- After creating your admin user in Supabase Authentication, run this separately,
-- replacing the UUID with that user's Authentication UID:
-- insert into public.user_roles (user_id, role) values ('YOUR-AUTH-USER-UUID', 'admin')
-- on conflict (user_id) do update set role = excluded.role;

-- Optional Storage policies if you later enable direct browser uploads to the existing
-- Product-Images bucket. The current form accepts public image URLs and does not upload files.
-- create policy "Admins can upload product images" on storage.objects
-- for insert to authenticated with check (bucket_id = 'Product-Images' and public.is_store_admin());
-- create policy "Admins can update product images" on storage.objects
-- for update to authenticated using (bucket_id = 'Product-Images' and public.is_store_admin())
-- with check (bucket_id = 'Product-Images' and public.is_store_admin());
