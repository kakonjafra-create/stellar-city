-- The Stellar City — Supabase schema
-- Run this in the Supabase SQL editor (Dashboard -> SQL Editor -> New query).

-- 1. Editable website content (one JSON blob per section key)
create table if not exists site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Project updates / news
create table if not exists project_updates (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  date date not null default current_date,
  summary text not null default '',
  body text not null default '',
  cover text not null default '',
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Contact messages
create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null default '',
  message text not null,
  created_at timestamptz not null default now()
);

-- 4. Investor-interest submissions
create table if not exists investor_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null default '',
  country text not null default '',
  company text not null default '',
  interest_area text not null default '',
  interest_range text not null default '',
  message text not null default '',
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. Newsletter subscribers
create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: deny anonymous access by default.
-- The server uses the service-role key, which bypasses RLS.
alter table site_content enable row level security;
alter table project_updates enable row level security;
alter table contact_messages enable row level security;
alter table investor_submissions enable row level security;
alter table newsletter_subscribers enable row level security;

-- Public may read site content and published updates (used if you ever
-- switch the frontend to the anon key).
create policy "public read site_content" on site_content
  for select using (true);
create policy "public read published updates" on project_updates
  for select using (published = true);

-- 6. Storage bucket for uploaded media (images, video posters, mp4 files)
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "public read media" on storage.objects
  for select using (bucket_id = 'media');
