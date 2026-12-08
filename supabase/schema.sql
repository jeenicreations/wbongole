-- WORLD BUILDING: Contact Enquiries Table for Supabase (PostgreSQL)
create extension if not exists "pgcrypto";

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  service text not null,
  description text not null,
  source_ip text,
  user_agent text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (server route uses service_role key)
alter table public.enquiries enable row level security;

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
