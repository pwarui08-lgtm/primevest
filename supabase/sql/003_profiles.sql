create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  first_name text not null check (char_length(btrim(first_name)) between 1 and 80),
  last_name text not null check (char_length(btrim(last_name)) between 1 and 80),
  phone text not null check (char_length(btrim(phone)) between 7 and 30),
  terms_accepted_at timestamptz not null,
  terms_version text not null check (char_length(btrim(terms_version)) between 1 and 80),
  email_verified_at timestamptz,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now()
);

alter table public.profiles
  add column if not exists email_verified_at timestamptz;

alter table public.profiles enable row level security;

revoke all on table public.profiles from public, anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (first_name, last_name, phone) on table public.profiles to authenticated;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users can update their own contact details" on public.profiles;
create policy "Users can update their own contact details"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

revoke all on function public.set_updated_at() from public, anon, authenticated;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  user_metadata jsonb := new.raw_user_meta_data;
begin
  if user_metadata ->> 'accepted_terms' is distinct from 'true' then
    raise exception 'Terms acceptance is required to create a profile';
  end if;

  insert into public.profiles (
    id,
    first_name,
    last_name,
    phone,
    terms_accepted_at,
    terms_version
  )
  values (
    new.id,
    btrim(coalesce(user_metadata ->> 'first_name', '')),
    btrim(coalesce(user_metadata ->> 'last_name', '')),
    btrim(coalesce(user_metadata ->> 'phone', '')),
    pg_catalog.now(),
    'terms-v1-draft'
  );

  return new;
end;
$$;

revoke all on function public.create_profile_for_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row
  execute function public.create_profile_for_new_user();

create or replace function public.mark_profile_email_verified()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email_confirmed_at is not null
    and old.email_confirmed_at is null then
    update public.profiles
    set email_verified_at = new.email_confirmed_at
    where id = new.id
      and email_verified_at is null;
  end if;

  return new;
end;
$$;

revoke all on function public.mark_profile_email_verified() from public, anon, authenticated;

drop trigger if exists on_auth_user_email_confirmed on auth.users;
create trigger on_auth_user_email_confirmed
  after update of email_confirmed_at on auth.users
  for each row
  when (old.email_confirmed_at is null and new.email_confirmed_at is not null)
  execute function public.mark_profile_email_verified();
