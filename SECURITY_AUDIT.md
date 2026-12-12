# Chaitanya Spandana — Security Audit Report

## 1. Authentication & Authorization
- **Supabase Auth**: `/admin` requires authenticated Supabase sessions. Unauthenticated visitors cannot read or mutate administrative tables.
- **Role-Based Access Control (RBAC)**: `public.profiles` enforces `role IN ('admin', 'editor', 'viewer')` via `public.is_staff()` and `public.is_admin()` `SECURITY DEFINER` helpers. Only `admin` users can delete records from sensitive tables.

## 2. Database & Row Level Security (RLS)
- **Sensitive Beneficiary Tables Protected**: `schools`, `orphanages`, `old_age_homes`, and `volunteers` have RLS enabled with **zero public `SELECT` access**. Only authenticated `admin`/`editor` staff can query them.
- **Public Content Approval Gate**: `projects`, `events`, `gallery_items`, `initiatives`, and `team_members` only expose rows where `is_approved = true` to anonymous users.
- **Student Privacy**: Public `/team` pages strip personal mobile numbers and roll numbers from the rendered UI.

## 3. Input Validation & Injection Protection
- **`/api/intake`**: Validates `name`, `email` (regex), `role` (allowlist: `volunteer`, `partner`, `sponsor`, `contact`), and `message` length server-side before inserting into Supabase via parameterized client queries (preventing SQL injection).
- **XSS Prevention**: No `dangerouslySetInnerHTML` or raw HTML injection is used anywhere in the codebase.

## 4. Secrets & Environment Handling
- `SUPABASE_SERVICE_ROLE_KEY` is never referenced in client components or prefixed with `NEXT_PUBLIC_`.
- `.env.example` documents required variables without exposing real credentials.
