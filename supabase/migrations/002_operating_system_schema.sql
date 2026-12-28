-- Chaitanya Spandana Digital Operating System — Phase 2 Migration
-- Run after 001_initial_schema.sql in Supabase SQL Editor.

-- 1. Expand role hierarchy on profiles
alter table public.profiles
  drop constraint if exists profiles_role_check;

alter table public.profiles
  add column if not exists roll_no text,
  add column if not exists department text,
  add column if not exists study_year text,
  add column if not exists is_active boolean not null default true,
  add constraint profiles_role_check
    check (role in ('member', 'lead', 'executive', 'faculty', 'admin', 'viewer'));

create or replace function public.has_role(allowed text[])
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_active = true and role = any(allowed)
  );
$$;

-- 2. Immutable Audit Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  actor_email text,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.audit_logs enable row level security;
create policy "Only faculty and admin read audit logs"
  on public.audit_logs for select
  using (public.has_role(array['faculty', 'admin']));
create policy "Authenticated staff insert audit logs"
  on public.audit_logs for insert
  with check (auth.uid() is not null);

-- 3. CMS Content Blocks
create table if not exists public.cms_blocks (
  key text primary key,
  section text not null,
  title text not null,
  content_json jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

alter table public.cms_blocks enable row level security;
create policy "Public read published cms blocks"
  on public.cms_blocks for select
  using (is_published = true or public.has_role(array['executive', 'faculty', 'admin']));
create policy "Executives and admins manage cms blocks"
  on public.cms_blocks for all
  using (public.has_role(array['executive', 'faculty', 'admin']))
  with check (public.has_role(array['executive', 'faculty', 'admin']));

-- 4. Community Surveys
create table if not exists public.community_surveys (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid references auth.users(id) on delete set null,
  surveyor_name text not null,
  location_name text not null,
  latitude double precision,
  longitude double precision,
  need_category text not null,
  priority_score integer not null default 3 check (priority_score between 1 and 5),
  beneficiary_count integer check (beneficiary_count >= 0),
  findings text not null,
  evidence_urls text[] not null default '{}',
  status text not null default 'submitted' check (status in ('draft', 'submitted', 'faculty_review', 'approved', 'converted_to_project', 'rejected')),
  reviewed_by uuid references auth.users(id) on delete set null,
  review_notes text,
  ai_recommendation jsonb,
  created_at timestamptz not null default now()
);

alter table public.community_surveys enable row level security;
create policy "Members and staff read surveys"
  on public.community_surveys for select
  using (public.has_role(array['member', 'lead', 'executive', 'faculty', 'admin']));
create policy "Members submit surveys"
  on public.community_surveys for insert
  with check (public.has_role(array['member', 'lead', 'executive', 'faculty', 'admin']));
create policy "Faculty and executives review surveys"
  on public.community_surveys for update
  using (public.has_role(array['executive', 'faculty', 'admin']))
  with check (public.has_role(array['executive', 'faculty', 'admin']));

-- 5. Project Tasks & Attendance
create table if not exists public.project_tasks (
  id uuid primary key default gen_random_uuid(),
  project_slug text not null,
  title text not null,
  assignee_email text,
  status text not null default 'todo' check (status in ('todo', 'in_progress', 'done')),
  due_date date,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.project_tasks enable row level security;
create policy "Members read tasks"
  on public.project_tasks for select
  using (public.has_role(array['member', 'lead', 'executive', 'faculty', 'admin']));
create policy "Leads and executives manage tasks"
  on public.project_tasks for all
  using (public.has_role(array['lead', 'executive', 'faculty', 'admin']))
  with check (public.has_role(array['lead', 'executive', 'faculty', 'admin']));

create table if not exists public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  project_slug text not null,
  member_email text not null,
  member_name text not null,
  check_in_method text not null default 'qr' check (check_in_method in ('qr', 'manual')),
  checked_in_at timestamptz not null default now(),
  verified_by uuid references auth.users(id) on delete set null
);

alter table public.attendance_records enable row level security;
create policy "Members read attendance"
  on public.attendance_records for select
  using (public.has_role(array['member', 'lead', 'executive', 'faculty', 'admin']));
create policy "Leads and executives record attendance"
  on public.attendance_records for insert
  with check (public.has_role(array['lead', 'executive', 'faculty', 'admin']));

-- 6. Voice of Hyderabad (VOH) Portal
create table if not exists public.voh_registrations (
  id uuid primary key default gen_random_uuid(),
  edition_year text not null default '2026-27',
  participant_name text not null,
  email text not null,
  phone text not null,
  college_or_city text not null,
  category text not null check (category in ('Classical', 'Light Music', 'Western', 'Fusion / Folk')),
  audition_media_url text,
  payment_status text not null default 'pending' check (payment_status in ('pending', 'verified', 'waived')),
  payment_reference text,
  qr_token text not null unique default encode(gen_random_bytes(12), 'hex'),
  checked_in boolean not null default false,
  round_reached integer not null default 1 check (round_reached between 1 and 4),
  certificate_code text unique,
  created_at timestamptz not null default now()
);

alter table public.voh_registrations enable row level security;
create policy "Public can register for VOH"
  on public.voh_registrations for insert
  with check (payment_status = 'pending' and checked_in = false);
create policy "Staff read and manage VOH registrations"
  on public.voh_registrations for select
  using (public.has_role(array['lead', 'executive', 'faculty', 'admin']));
create policy "Staff update VOH registrations"
  on public.voh_registrations for update
  using (public.has_role(array['lead', 'executive', 'faculty', 'admin']))
  with check (public.has_role(array['lead', 'executive', 'faculty', 'admin']));

create table if not exists public.voh_scores (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.voh_registrations(id) on delete cascade,
  judge_id uuid references auth.users(id) on delete set null,
  judge_name text not null,
  round_number integer not null check (round_number between 1 and 4),
  pitch_score integer not null check (pitch_score between 0 and 10),
  rhythm_score integer not null check (rhythm_score between 0 and 10),
  expression_score integer not null check (expression_score between 0 and 10),
  remarks text,
  created_at timestamptz not null default now()
);

alter table public.voh_scores enable row level security;
create policy "Staff manage VOH scores"
  on public.voh_scores for all
  using (public.has_role(array['lead', 'executive', 'faculty', 'admin']))
  with check (public.has_role(array['lead', 'executive', 'faculty', 'admin']));

-- 7. Recruitment, Sponsorship CRM, Financial Ledger & Alumni
create table if not exists public.recruitment_applications (
  id uuid primary key default gen_random_uuid(),
  cycle_name text not null default 'AY 2026-27',
  applicant_name text not null,
  roll_no text not null,
  department text not null,
  study_year text not null,
  email text not null,
  preferred_domain text not null,
  statement text not null,
  status text not null default 'applied' check (status in ('applied', 'shortlisted', 'inducted', 'declined')),
  created_at timestamptz not null default now()
);

alter table public.recruitment_applications enable row level security;
create policy "Public submit recruitment application"
  on public.recruitment_applications for insert
  with check (status = 'applied');
create policy "Executives and faculty read recruitment"
  on public.recruitment_applications for select
  using (public.has_role(array['executive', 'faculty', 'admin']));
create policy "Executives and faculty update recruitment"
  on public.recruitment_applications for update
  using (public.has_role(array['executive', 'faculty', 'admin']))
  with check (public.has_role(array['executive', 'faculty', 'admin']));

create table if not exists public.sponsorship_deals (
  id uuid primary key default gen_random_uuid(),
  organization text not null,
  contact_name text not null,
  contact_email text,
  tier text not null default 'Partner',
  amount_inr integer not null default 0 check (amount_inr >= 0),
  academic_year text not null default '2026-27',
  stage text not null default 'prospect' check (stage in ('prospect', 'proposal_sent', 'confirmed', 'fulfilled')),
  notes text,
  created_at timestamptz not null default now()
);

alter table public.sponsorship_deals enable row level security;
create policy "Executives and faculty manage sponsors"
  on public.sponsorship_deals for all
  using (public.has_role(array['executive', 'faculty', 'admin']))
  with check (public.has_role(array['executive', 'faculty', 'admin']));

create table if not exists public.financial_ledger (
  id uuid primary key default gen_random_uuid(),
  academic_year text not null,
  project_slug text,
  entry_type text not null check (entry_type in ('income', 'expense')),
  category text not null,
  amount_inr integer not null check (amount_inr >= 0),
  receipt_url text,
  notes text,
  approval_status text not null default 'pending' check (approval_status in ('pending', 'faculty_approved', 'rejected')),
  approved_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.financial_ledger enable row level security;
create policy "Executives and faculty read ledger"
  on public.financial_ledger for select
  using (public.has_role(array['executive', 'faculty', 'admin']));
create policy "Executives insert ledger"
  on public.financial_ledger for insert
  with check (public.has_role(array['executive', 'faculty', 'admin']) and approval_status = 'pending');
create policy "Only faculty and admin approve ledger"
  on public.financial_ledger for update
  using (public.has_role(array['faculty', 'admin']))
  with check (public.has_role(array['faculty', 'admin']));

create table if not exists public.alumni (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  graduation_year text not null,
  department text not null,
  past_role text not null,
  current_org text,
  mentorship_available boolean not null default false,
  public_linkedin text,
  created_at timestamptz not null default now()
);

alter table public.alumni enable row level security;
create policy "Public read alumni directory"
  on public.alumni for select
  using (true);
create policy "Executives and admin manage alumni"
  on public.alumni for all
  using (public.has_role(array['executive', 'faculty', 'admin']))
  with check (public.has_role(array['executive', 'faculty', 'admin']));
