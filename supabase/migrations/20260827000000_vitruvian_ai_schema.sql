-- ============================================================
-- Vitruvian AI — Supabase schema
-- Run in Supabase SQL editor, or via `supabase db push` as a migration.
-- ============================================================

-- ---------- ENUMS ----------

create type pipeline_stage as enum (
  'tsa',               -- Pre-Approval
  'finding_gate',      -- Finding property
  'boarding',          -- Under Contract
  'cruising_altitude', -- Underwriting
  'descent',           -- Appraisal back
  'cleared_for_landing',-- CTC
  'landing',           -- Closing
  'baggage_claim'      -- Post-close
);

create type partner_type as enum (
  'agent', 'financial_advisor', 'insurance_agent', 'lawyer', 'builder', 'business_owner'
);

create type partner_tier as enum ('tier_1', 'tier_2', 'tier_3');

create type user_role as enum ('loan_officer', 'ops', 'processor', 'outreach');

-- ---------- USERS (extends Supabase auth.users) ----------

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  role user_role not null,
  twilio_number text,             -- the Twilio number assigned to this person for outbound caller ID
  email text,
  created_at timestamptz default now()
);

-- ---------- PARTNERS (referral network) ----------

create table public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  type partner_type not null default 'agent',
  tier partner_tier not null default 'tier_3',
  phone text,
  email text,
  deals_closed_count int not null default 0,
  last_contact_date date,
  tier_promoted_at timestamptz,
  notes text,
  created_at timestamptz default now()
);

-- ---------- LEADS ----------

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  referred_by uuid references public.partners(id),
  application_sent_at timestamptz,
  application_status text default 'not_sent',  -- not_sent / sent / opened / started / completed
  last_follow_up_at timestamptz,
  stage pipeline_stage not null default 'tsa',
  created_at timestamptz default now()
);

-- ---------- PIPELINE (active loan files) ----------

create table public.pipeline (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id),
  loan_number text,
  loan_amount numeric,
  name text not null,
  email text,
  phone text,
  stage pipeline_stage not null default 'tsa',
  stage_entered_at timestamptz default now(),
  appraisal_due_date date,
  appraisal_received boolean default false,
  hoi_received boolean default false,
  assigned_to uuid references public.users(id),
  last_updated timestamptz default now()
);

-- ---------- PAST CLIENTS ----------

create table public.past_clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  date_closed date not null,
  last_communicated_at timestamptz,
  review_requested_at timestamptz,
  review_posted boolean default false,
  referral_asked_at timestamptz,
  last_rate numeric,
  refi_eligible boolean default false
);

-- ---------- CALL LOG (auto-populated by Twilio webhooks) ----------

create table public.call_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  contact_type text,      -- 'lead' | 'pipeline' | 'partner' | 'past_client'
  contact_id uuid,
  direction text,          -- 'inbound' | 'outbound'
  duration_seconds int,
  recording_url text,
  occurred_at timestamptz default now()
);

-- ---------- CALL QUEUE (generated daily by scheduled function) ----------

create table public.call_queue (
  id uuid primary key default gen_random_uuid(),
  queue_date date not null default current_date,
  contact_type text,
  contact_id uuid,
  reason text,
  assigned_to uuid references public.users(id),
  completed boolean default false,
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.users enable row level security;
alter table public.partners enable row level security;
alter table public.leads enable row level security;
alter table public.pipeline enable row level security;
alter table public.past_clients enable row level security;
alter table public.call_log enable row level security;
alter table public.call_queue enable row level security;

-- Baseline: any authenticated team member can read everything.
-- Tighten per-table later (e.g. restrict past_clients financial detail to loan_officer + ops)
-- once roles are finalized — this is a safe starting point, not the final policy set.

create policy "team can read partners" on public.partners
  for select using (auth.role() = 'authenticated');

create policy "team can read leads" on public.leads
  for select using (auth.role() = 'authenticated');

create policy "team can read pipeline" on public.pipeline
  for select using (auth.role() = 'authenticated');

create policy "team can read past_clients" on public.past_clients
  for select using (auth.role() = 'authenticated');

create policy "team can read call_log" on public.call_log
  for select using (auth.role() = 'authenticated');

create policy "users see own call_queue or ops sees all" on public.call_queue
  for select using (
    assigned_to = auth.uid()
    or exists (select 1 from public.users u where u.id = auth.uid() and u.role = 'ops')
  );

-- Writes: start permissive for the team (authenticated insert/update),
-- then restrict per-table as real usage patterns settle.
create policy "team can write partners" on public.partners
  for all using (auth.role() = 'authenticated');
create policy "team can write leads" on public.leads
  for all using (auth.role() = 'authenticated');
create policy "team can write pipeline" on public.pipeline
  for all using (auth.role() = 'authenticated');
create policy "team can write past_clients" on public.past_clients
  for all using (auth.role() = 'authenticated');

-- ============================================================
-- NOTES FOR ERIC
-- ============================================================
-- 1. Run this in Supabase SQL editor once to create the schema, or save as
--    supabase/migrations/0001_init.sql and run `supabase db push`.
-- 2. auth.users is Supabase's built-in auth table — public.users extends it
--    1:1. Create the public.users row right after each team member signs up
--    (a Supabase trigger on auth.users insert is the clean way to do this).
-- 3. twilio_number on public.users is what the calling backend looks up to
--    set outbound caller ID — populate this manually for Tyler/Amanda/Jessica
--    once their Twilio numbers are provisioned.
-- 4. RLS policies above are intentionally loose (any authenticated team
--    member can read/write most tables) to get the team unblocked fast.
--    Tighten before this holds real client NPI in production — GLBA
--    expects access controls scoped to job function, not just "logged in."
-- ============================================================
