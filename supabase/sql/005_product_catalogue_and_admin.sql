alter table public.investment_products
  alter column product_type drop not null,
  alter column description drop not null,
  alter column risk_summary drop not null,
  alter column liquidity_terms drop not null,
  alter column created_by set default auth.uid(),
  add column if not exists short_description text,
  add column if not exists minimum_investment_minor bigint,
  add column if not exists maximum_investment_minor bigint,
  add column if not exists duration_days integer,
  add column if not exists fees_and_charges text,
  add column if not exists eligibility_requirements text,
  add column if not exists terms_and_conditions text,
  add column if not exists return_methodology text,
  add column if not exists approval_reference text,
  add column if not exists approved_by uuid references auth.users (id) on delete set null,
  add column if not exists approved_at timestamptz;

do $$
begin
  if not exists (
    select 1 from pg_catalog.pg_constraint
    where conname = 'investment_products_amounts_valid'
      and conrelid = 'public.investment_products'::regclass
  ) then
    alter table public.investment_products
      add constraint investment_products_amounts_valid
      check (
        (minimum_investment_minor is null or minimum_investment_minor > 0)
        and (maximum_investment_minor is null
          or (minimum_investment_minor is not null
            and maximum_investment_minor >= minimum_investment_minor))
        and (duration_days is null or duration_days > 0)
      ) not valid;
  end if;

  if not exists (
    select 1 from pg_catalog.pg_constraint
    where conname = 'investment_products_publish_complete'
      and conrelid = 'public.investment_products'::regclass
  ) then
    alter table public.investment_products
      add constraint investment_products_publish_complete
      check (
        status <> 'published'
        or (
          product_type is not null
          and char_length(btrim(product_type)) between 1 and 80
          and short_description is not null
          and char_length(btrim(short_description)) between 1 and 500
          and description is not null
          and char_length(btrim(description)) between 1 and 4000
          and risk_summary is not null
          and char_length(btrim(risk_summary)) between 1 and 4000
          and liquidity_terms is not null
          and char_length(btrim(liquidity_terms)) between 1 and 2000
          and minimum_investment_minor is not null
          and duration_days is not null
          and fees_and_charges is not null
          and char_length(btrim(fees_and_charges)) between 1 and 2000
          and eligibility_requirements is not null
          and char_length(btrim(eligibility_requirements)) between 1 and 2000
          and terms_and_conditions is not null
          and char_length(btrim(terms_and_conditions)) between 1 and 4000
          and (
            return_methodology is null
            or char_length(btrim(return_methodology)) between 1 and 4000
          )
          and approval_reference is not null
          and char_length(btrim(approval_reference)) between 1 and 1000
          and approved_by is not null
          and approved_at is not null
        )
      ) not valid;
  end if;
end
$$;

create table if not exists public.product_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  granted_at timestamptz not null default pg_catalog.now(),
  granted_by uuid references auth.users (id) on delete set null
);

alter table public.product_admins enable row level security;
revoke all on table public.product_admins from public, anon, authenticated;

create or replace function public.is_product_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.product_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_product_admin() from public, anon;
grant execute on function public.is_product_admin() to authenticated;

drop policy if exists "Published products are publicly readable" on public.investment_products;
drop policy if exists "Customers and product administrators can read products" on public.investment_products;
drop policy if exists "Product administrators can add products" on public.investment_products;
drop policy if exists "Product administrators can update products" on public.investment_products;

revoke all on table public.investment_products from public, anon, authenticated;
grant select (
  id,
  slug,
  name,
  product_type,
  short_description,
  description,
  risk_summary,
  liquidity_terms,
  minimum_investment_minor,
  maximum_investment_minor,
  duration_days,
  fees_and_charges,
  eligibility_requirements,
  terms_and_conditions,
  return_methodology,
  status,
  created_at,
  updated_at
) on table public.investment_products to authenticated;
grant insert (
  slug,
  name,
  product_type,
  short_description,
  description,
  risk_summary,
  liquidity_terms,
  minimum_investment_minor,
  maximum_investment_minor,
  duration_days,
  fees_and_charges,
  eligibility_requirements,
  terms_and_conditions,
  return_methodology,
  status,
  approval_reference,
  approved_by,
  approved_at
) on table public.investment_products to authenticated;
grant update (
  slug,
  name,
  product_type,
  short_description,
  description,
  risk_summary,
  liquidity_terms,
  minimum_investment_minor,
  maximum_investment_minor,
  duration_days,
  fees_and_charges,
  eligibility_requirements,
  terms_and_conditions,
  return_methodology,
  status,
  approval_reference,
  approved_by,
  approved_at
) on table public.investment_products to authenticated;

create policy "Customers and product administrators can read products"
  on public.investment_products
  for select
  to authenticated
  using (
    public.is_product_admin()
    or (
      status = 'published'
      and product_type is not null
      and char_length(btrim(product_type)) between 1 and 80
      and short_description is not null
      and char_length(btrim(short_description)) between 1 and 500
      and description is not null
      and char_length(btrim(description)) between 1 and 4000
      and risk_summary is not null
      and char_length(btrim(risk_summary)) between 1 and 4000
      and liquidity_terms is not null
      and char_length(btrim(liquidity_terms)) between 1 and 2000
      and minimum_investment_minor > 0
      and (maximum_investment_minor is null
        or maximum_investment_minor >= minimum_investment_minor)
      and duration_days > 0
      and fees_and_charges is not null
      and char_length(btrim(fees_and_charges)) between 1 and 2000
      and eligibility_requirements is not null
      and char_length(btrim(eligibility_requirements)) between 1 and 2000
      and terms_and_conditions is not null
      and char_length(btrim(terms_and_conditions)) between 1 and 4000
      and approval_reference is not null
      and char_length(btrim(approval_reference)) between 1 and 1000
      and approved_by is not null
      and approved_at is not null
    )
  );

create policy "Product administrators can add products"
  on public.investment_products
  for insert
  to authenticated
  with check (
    public.is_product_admin()
    and created_by = (select auth.uid())
    and (
      status <> 'published'
      or approved_by = (select auth.uid())
    )
  );

create policy "Product administrators can update products"
  on public.investment_products
  for update
  to authenticated
  using (public.is_product_admin())
  with check (
    public.is_product_admin()
    and (
      status <> 'published'
      or approved_by = (select auth.uid())
    )
  );

create table if not exists public.investment_product_audit (
  id bigint generated always as identity primary key,
  product_id uuid not null,
  actor_id uuid references auth.users (id) on delete set null,
  action text not null check (action in ('INSERT', 'UPDATE')),
  old_record jsonb,
  new_record jsonb,
  created_at timestamptz not null default pg_catalog.now()
);

alter table public.investment_product_audit enable row level security;
revoke all on table public.investment_product_audit from public, anon, authenticated;
grant select on table public.investment_product_audit to authenticated;

drop policy if exists "Product administrators can read product audit history"
  on public.investment_product_audit;
create policy "Product administrators can read product audit history"
  on public.investment_product_audit
  for select
  to authenticated
  using (public.is_product_admin());

create or replace function public.audit_investment_product_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.investment_product_audit (
    product_id,
    actor_id,
    action,
    old_record,
    new_record
  )
  values (
    new.id,
    (select auth.uid()),
    tg_op,
    case when tg_op = 'UPDATE' then pg_catalog.to_jsonb(old) else null end,
    pg_catalog.to_jsonb(new)
  );

  return new;
end;
$$;

revoke all on function public.audit_investment_product_change() from public, anon, authenticated;

drop trigger if exists audit_investment_product_change on public.investment_products;
create trigger audit_investment_product_change
  after insert or update on public.investment_products
  for each row
  execute function public.audit_investment_product_change();

insert into public.investment_products (
  slug,
  name,
  minimum_investment_minor,
  duration_days,
  status
)
values
  ('pro-gas', 'Pro Gas', 30000, 7, 'draft'),
  ('totalenergies', 'TotalEnergies', 50000, 7, 'draft'),
  ('kengen', 'KenGen', 100000, 7, 'draft'),
  ('car-and-general', 'Car and General', 200000, 7, 'draft'),
  ('super-metro', 'Super Metro', 150000, 7, 'draft')
on conflict (slug) do nothing;
