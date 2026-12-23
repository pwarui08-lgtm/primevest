create table if not exists public.investment_products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  product_type text not null check (char_length(btrim(product_type)) between 1 and 80),
  description text not null check (char_length(btrim(description)) between 1 and 4000),
  risk_summary text not null check (char_length(btrim(risk_summary)) between 1 and 4000),
  liquidity_terms text not null check (char_length(btrim(liquidity_terms)) between 1 and 2000),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now()
);

alter table public.investment_products enable row level security;

revoke all on table public.investment_products from public, anon, authenticated;
grant select (
  id,
  name,
  product_type,
  description,
  risk_summary,
  liquidity_terms,
  status,
  created_at
) on table public.investment_products to anon, authenticated;

drop policy if exists "Published products are publicly readable" on public.investment_products;
create policy "Published products are publicly readable"
  on public.investment_products
  for select
  to anon, authenticated
  using (status = 'published');

drop trigger if exists set_investment_products_updated_at on public.investment_products;
create trigger set_investment_products_updated_at
  before update on public.investment_products
  for each row
  execute function public.set_updated_at();

create index if not exists investment_products_published_created_at_idx
  on public.investment_products (created_at desc)
  where status = 'published';
