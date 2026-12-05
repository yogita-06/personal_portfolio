-- Supabase Schema for Yogita Jha Portfolio Lead Management
-- Run this SQL in your Supabase SQL Editor before enabling lead capture.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  business_email text not null,
  company_name text not null,
  website_url text,
  country text not null,
  interested_service text not null,
  estimated_budget text not null,
  project_timeline text not null,
  project_description text not null,
  consent_accepted boolean not null default false,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'qualified', 'proposal_sent', 'archived')),
  submission_fingerprint text
);

create index if not exists idx_leads_created_at
  on public.leads (created_at desc);

create index if not exists idx_leads_status
  on public.leads (status);

create index if not exists idx_leads_fingerprint
  on public.leads (submission_fingerprint, created_at desc);

-- Enable Row Level Security
alter table public.leads enable row level security;

-- Revoke direct read/update/delete access from anonymous public clients.
-- Server routes use SUPABASE_SERVICE_ROLE_KEY which bypasses RLS safely on the backend.
drop policy if exists "Allow validated anonymous lead inserts" on public.leads;
create policy "Allow validated anonymous lead inserts"
  on public.leads
  for insert
  to anon
  with check (
    consent_accepted = true
    and char_length(full_name) >= 2
    and char_length(business_email) >= 5
    and char_length(project_description) >= 20
  );

drop policy if exists "Block public reads on leads" on public.leads;
create policy "Block public reads on leads"
  on public.leads
  for select
  to anon
  using (false);
