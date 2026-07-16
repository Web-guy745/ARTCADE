-- ARTCADE — Phase 1: Authentication
-- Run this in your Supabase project's SQL Editor (Database > SQL Editor).

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'artist' check (role in ('artist', 'client')),
  bio text,
  country text,
  avatar_url text,
  is_verified boolean not null default false,
  is_genesis_artist boolean not null default false,
  wallet_address text,
  created_at timestamptz not null default now()
);

-- Row Level Security: users can only read/edit their own profile,
-- but anyone can view public profile info (needed later for Discover / artist pages).
alter table profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on profiles for select
  using (true);

create policy "Users can insert their own profile"
  on profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on profiles for update
  using (auth.uid() = id);
