-- ============================================================================
-- Brand Katha — Supabase schema (run this FIRST)
-- Paste the whole file into: Supabase dashboard -> SQL Editor -> New query -> Run
-- It is safe to run more than once.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1) PROFILES: one row per login account, linked to Supabase Auth users.
--    Holds the person's display name, access level, department and owner flag.
--    `name` should match the employee's name inside the app's Team list.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null default '',
  access      text not null default 'member' check (access in ('member','manager','admin')),
  dept        text,
  is_owner    boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 2) APP_STATE: the agency's data document(s). The app stores its whole JSON
--    under one key (e.g. "brandkatha:v7"). This is a single-tenant internal ERP,
--    so the team shares one document.
-- ---------------------------------------------------------------------------
create table if not exists public.app_state (
  key         text primary key,
  value       text not null default '',
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 3) Helper: is the current user an admin or the owner?  (SECURITY DEFINER so
--    it can read profiles without tripping row-level security recursion.)
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select (is_owner or access = 'admin') from public.profiles where id = auth.uid()),
    false
  );
$$;

-- ---------------------------------------------------------------------------
-- 4) Turn ON Row Level Security and define policies.
--    Nothing is readable or writable without a valid logged-in session.
-- ---------------------------------------------------------------------------
alter table public.profiles  enable row level security;
alter table public.app_state enable row level security;

-- profiles: a user can read & update THEIR OWN row; admins can read/manage all.
drop policy if exists profiles_self_read   on public.profiles;
drop policy if exists profiles_self_update on public.profiles;
drop policy if exists profiles_admin_all   on public.profiles;

create policy profiles_self_read on public.profiles
  for select using (id = auth.uid() or public.is_admin());

create policy profiles_self_update on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

create policy profiles_admin_all on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- app_state: any signed-in member can read & write the shared document.
-- (App-level roles control what the UI lets each person do.)
drop policy if exists app_state_read   on public.app_state;
drop policy if exists app_state_insert on public.app_state;
drop policy if exists app_state_update on public.app_state;

create policy app_state_read on public.app_state
  for select using (auth.uid() is not null);

create policy app_state_insert on public.app_state
  for insert with check (auth.uid() is not null);

create policy app_state_update on public.app_state
  for update using (auth.uid() is not null) with check (auth.uid() is not null);

-- ---------------------------------------------------------------------------
-- 5) Auto-create a profile whenever a new auth user is added.
--    Reads optional metadata (name / access) you can set when inviting a user.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name, access, dept)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'access', 'member'),
    new.raw_user_meta_data->>'dept'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Done. Next: run 02_seed_and_admin.sql AFTER you have created your first user.
