-- Stores every contact-form message and project-planner request from the website.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null check (source in ('contact', 'planner')),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text check (char_length(phone) <= 40),
  message text check (char_length(message) <= 5000),
  project_type text check (char_length(project_type) <= 60),
  features text[] not null default '{}',
  timeline text check (char_length(timeline) <= 40),
  status text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Row Level Security on with no policies: the public API can neither read nor write.
-- Only the submit-lead edge function (service role) inserts rows, after validating them.
alter table public.leads enable row level security;
