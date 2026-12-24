-- Safe to run more than once. Run after 003, 004 and 005.

-- New accounts: record verification if the email is already confirmed.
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
    id, first_name, last_name, phone,
    terms_accepted_at, terms_version, email_verified_at
  )
  values (
    new.id,
    btrim(coalesce(user_metadata ->> 'first_name', '')),
    btrim(coalesce(user_metadata ->> 'last_name', '')),
    btrim(coalesce(user_metadata ->> 'phone', '')),
    pg_catalog.now(),
    'terms-v1-draft',
    new.email_confirmed_at
  );

  return new;
end;
$$;

-- Accounts created before the profile trigger existed.
insert into public.profiles (
  id, first_name, last_name, phone,
  terms_accepted_at, terms_version, email_verified_at
)
select
  u.id,
  btrim(u.raw_user_meta_data ->> 'first_name'),
  btrim(u.raw_user_meta_data ->> 'last_name'),
  btrim(u.raw_user_meta_data ->> 'phone'),
  u.created_at,
  'terms-v1-draft',
  u.email_confirmed_at
from auth.users u
where u.raw_user_meta_data ->> 'accepted_terms' = 'true'
  and char_length(btrim(u.raw_user_meta_data ->> 'first_name')) between 1 and 80
  and char_length(btrim(u.raw_user_meta_data ->> 'last_name')) between 1 and 80
  and char_length(btrim(u.raw_user_meta_data ->> 'phone')) between 7 and 30
on conflict (id) do nothing;

-- Confirmed accounts that were never marked as verified.
update public.profiles p
set email_verified_at = u.email_confirmed_at
from auth.users u
where u.id = p.id
  and u.email_confirmed_at is not null
  and p.email_verified_at is null;
