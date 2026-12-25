-- Run this in the Supabase SQL Editor.
-- Enable RLS on every table. The service_role key must NEVER be used in browser code.

create extension if not exists pgcrypto;

create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  role text not null check (role in ('owner','admin')),
  permissions jsonb not null default '{"content":false,"media":false,"theme":false,"members":false}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  content_type text not null check (content_type in ('family','city','page','profile')),
  slug text not null,
  title jsonb not null default '{}'::jsonb,
  subtitle jsonb not null default '{}'::jsonb,
  body jsonb not null default '{}'::jsonb,
  image_path text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(content_type, slug)
);

create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  theme jsonb not null default '{"accent":"#aa8bd7","silver":"#d8d2e8","background":"#090810"}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.site_settings(id) values (1) on conflict do nothing;

alter table public.admin_profiles enable row level security;
alter table public.site_content enable row level security;
alter table public.site_settings enable row level security;

-- A signed-in user can read their own role row. Admin authorization is not based on client-side flags.
create policy "admins read own profile" on public.admin_profiles
for select to authenticated using (auth.uid() = user_id);

-- Public can read published content. Authenticated admins with the relevant permission can manage it.
create policy "public read published content" on public.site_content
for select to anon, authenticated using (is_published = true);

create or replace function public.is_owner()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists (
  select 1 from public.admin_profiles
  where user_id = auth.uid() and role = 'owner'
) $$;

create or replace function public.can_manage_content()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists (
  select 1 from public.admin_profiles
  where user_id = auth.uid()
  and (role = 'owner' or coalesce((permissions->>'content')::boolean,false))
) $$;

create or replace function public.can_manage_media()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists (
  select 1 from public.admin_profiles
  where user_id = auth.uid()
  and (role = 'owner' or coalesce((permissions->>'media')::boolean,false))
) $$;

create or replace function public.can_manage_theme()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists (
  select 1 from public.admin_profiles
  where user_id = auth.uid()
  and (role = 'owner' or coalesce((permissions->>'theme')::boolean,false))
) $$;

create policy "authorized admins manage content" on public.site_content
for all to authenticated using (public.can_manage_content())
with check (public.can_manage_content());

create policy "public read site theme" on public.site_settings
for select to anon, authenticated using (true);

create policy "authorized admins update theme" on public.site_settings
for update to authenticated using (public.can_manage_theme())
with check (public.can_manage_theme());

-- Storage bucket
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('site-media','site-media',true,10485760,array['image/jpeg','image/png','image/webp','image/gif','image/svg+xml'])
on conflict (id) do nothing;

create policy "public can view site media" on storage.objects
for select to anon, authenticated using (bucket_id = 'site-media');

create policy "authorized admins upload site media" on storage.objects
for insert to authenticated with check (
  bucket_id = 'site-media' and public.can_manage_media()
);

create policy "authorized admins update site media" on storage.objects
for update to authenticated using (
  bucket_id = 'site-media' and public.can_manage_media()
) with check (
  bucket_id = 'site-media' and public.can_manage_media()
);

create policy "authorized admins delete site media" on storage.objects
for delete to authenticated using (
  bucket_id = 'site-media' and public.can_manage_media()
);

-- OWNER BOOTSTRAP:
-- 1) Create the first user in Supabase Authentication > Users.
-- 2) Copy that user's UUID.
-- 3) Run the following separately, replacing UUID and display name:
-- insert into public.admin_profiles(user_id, display_name, role, permissions)
-- values ('PASTE-USER-UUID-HERE', 'Owner', 'owner',
-- '{"content":true,"media":true,"theme":true,"members":true}'::jsonb);
--
-- Add admins only while signed in as owner via a trusted server-side function
-- (Edge Function with service role stored as a secret). Never expose service_role in frontend.
