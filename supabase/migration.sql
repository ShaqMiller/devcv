-- ─── Run this in your Supabase SQL editor ───────────────────────────────────

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── Profiles ────────────────────────────────────────────────────────────────
-- Extends Supabase auth.users. Created automatically on signup via trigger.

create table public.profiles (
  id               uuid references auth.users on delete cascade primary key,
  plan             text not null default 'free' check (plan in ('free', 'pro')),
  stripe_customer_id text unique,
  ai_credits_used  int not null default 0,
  created_at       timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── Resumes ─────────────────────────────────────────────────────────────────

create table public.resumes (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references auth.users on delete cascade not null,
  slug          text unique not null,               -- used for /cv/:slug public URL
  content       jsonb not null default '{}',        -- full ResumeData JSON
  github_token  text,                               -- encrypted GitHub access token
  is_public     boolean not null default false,
  updated_at    timestamptz not null default now()
);

alter table public.resumes enable row level security;

create policy "Users can CRUD own resumes"
  on public.resumes for all
  using (auth.uid() = user_id);

create policy "Public resumes are readable by anyone"
  on public.resumes for select
  using (is_public = true);

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger resumes_updated_at
  before update on public.resumes
  for each row execute procedure public.handle_updated_at();

-- ─── Indexes ─────────────────────────────────────────────────────────────────

create index resumes_user_id_idx on public.resumes (user_id);
create index resumes_slug_idx on public.resumes (slug);
