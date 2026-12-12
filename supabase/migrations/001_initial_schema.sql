-- Chaitanya Spandana Official Website — PostgreSQL Schema & Row Level Security
-- Run this migration in your Supabase SQL Editor or CLI.

create extension if not exists "pgcrypto";

-- 1. Role-based access control profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'viewer' check (role in ('admin', 'editor', 'viewer')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Admins manage profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

-- 2. Initiatives (6 Core Departments)
create table if not exists public.initiatives (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  sdg_tag text not null,
  description text not null,
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.initiatives enable row level security;
create policy "Public read approved initiatives" on public.initiatives for select using (is_approved = true or public.is_staff());
create policy "Staff manage initiatives" on public.initiatives for all using (public.is_staff()) with check (public.is_staff());

-- 3. Schools Database (SENSITIVE: Never publicly readable)
create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  mandal_or_area text,
  contact_person text,
  contact_phone text,
  student_count integer check (student_count >= 0),
  notes text,
  created_at timestamptz not null default now()
);

alter table public.schools enable row level security;
create policy "Only staff read schools" on public.schools for select using (public.is_staff());
create policy "Only staff write schools" on public.schools for insert with check (public.is_staff());
create policy "Only staff update schools" on public.schools for update using (public.is_staff()) with check (public.is_staff());
create policy "Only admin delete schools" on public.schools for delete using (public.is_admin());

-- 4. Orphanages Database (SENSITIVE: Never publicly readable)
create table if not exists public.orphanages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  caretaker_name text,
  contact_phone text,
  residents_count integer check (residents_count >= 0),
  needs_summary text,
  created_at timestamptz not null default now()
);

alter table public.orphanages enable row level security;
create policy "Only staff read orphanages" on public.orphanages for select using (public.is_staff());
create policy "Only staff write orphanages" on public.orphanages for insert with check (public.is_staff());
create policy "Only staff update orphanages" on public.orphanages for update using (public.is_staff()) with check (public.is_staff());
create policy "Only admin delete orphanages" on public.orphanages for delete using (public.is_admin());

-- 5. Old-Age Homes Database (SENSITIVE: Never publicly readable)
create table if not exists public.old_age_homes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  coordinator_name text,
  contact_phone text,
  residents_count integer check (residents_count >= 0),
  notes text,
  created_at timestamptz not null default now()
);

alter table public.old_age_homes enable row level security;
create policy "Only staff read old_age_homes" on public.old_age_homes for select using (public.is_staff());
create policy "Only staff write old_age_homes" on public.old_age_homes for insert with check (public.is_staff());
create policy "Only staff update old_age_homes" on public.old_age_homes for update using (public.is_staff()) with check (public.is_staff());
create policy "Only admin delete old_age_homes" on public.old_age_homes for delete using (public.is_admin());

-- 6. Projects & Events
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  academic_year text not null,
  event_type text not null default 'State' check (event_type in ('College', 'State', 'National', 'International')),
  event_date text not null,
  initiative_id uuid references public.initiatives(id) on delete set null,
  school_id uuid references public.schools(id) on delete set null,
  orphanage_id uuid references public.orphanages(id) on delete set null,
  old_age_home_id uuid references public.old_age_homes(id) on delete set null,
  location text,
  participants_label text,
  impact_summary text not null,
  full_summary text,
  report_url text,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
create policy "Public read approved projects" on public.projects for select using (is_approved = true or public.is_staff());
create policy "Staff manage projects" on public.projects for all using (public.is_staff()) with check (public.is_staff());

-- 7. Events Calendar & Activities
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  academic_year text not null,
  quarter text,
  event_date text not null,
  status text not null default 'planned' check (status in ('planned', 'completed', 'cancelled')),
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.events enable row level security;
create policy "Public read approved events" on public.events for select using (is_approved = true or public.is_staff());
create policy "Staff manage events" on public.events for all using (public.is_staff()) with check (public.is_staff());

-- 8. Gallery
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  image_url text not null,
  caption text not null,
  academic_year text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.gallery_items enable row level security;
create policy "Public read approved gallery" on public.gallery_items for select using (is_approved = true or public.is_staff());
create policy "Staff manage gallery" on public.gallery_items for all using (public.is_staff()) with check (public.is_staff());

-- 9. Team & Governance
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  designation text not null,
  role_group text not null check (role_group in ('faculty', 'executive', 'department_lead')),
  department text not null,
  academic_year text not null,
  study_year text,
  public_email text,
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.team_members enable row level security;
create policy "Public read approved team" on public.team_members for select using (is_approved = true or public.is_staff());
create policy "Staff manage team" on public.team_members for all using (public.is_staff()) with check (public.is_staff());

-- 10. Volunteers & Partner Inquiries (SENSITIVE: Public insert only, never public select)
create table if not exists public.volunteers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  interest_type text not null check (interest_type in ('volunteer', 'partner', 'sponsor', 'contact')),
  organization text,
  notes text not null,
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'approved', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.volunteers enable row level security;
create policy "Public can submit volunteer inquiry" on public.volunteers for insert with check (status = 'pending');
create policy "Only staff read volunteers" on public.volunteers for select using (public.is_staff());
create policy "Only staff update volunteers" on public.volunteers for update using (public.is_staff()) with check (public.is_staff());
create policy "Only admin delete volunteers" on public.volunteers for delete using (public.is_admin());
