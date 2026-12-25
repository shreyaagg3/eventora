-- =============================================================================
-- EVENTORA — Complete PostgreSQL Database Schema for Supabase
-- Includes STRICT Row Level Security (RLS) so:
--   • A user's personal details (name, email, phone, member_id) are NEVER exposed
--     to other users.
--   • Other users / organisers can ONLY see registration_number (ticket_code)
--     & check-in status via the safe view `public_event_ticket_numbers`.
--   • Only the user themselves (own row) and the Website Owner (role = 'admin')
--     can read full registration details.
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. PROFILES
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  member_id text unique not null,
  full_name text not null,
  email text unique not null,
  role text not null check (role in ('student', 'college', 'family', 'organiser', 'vendor', 'company', 'admin')) default 'student',
  city text,
  phone text,
  avatar_url text,
  bio text,
  is_verified boolean default false,
  created_at timestamptz default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. COLLEGES
create table if not exists colleges (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete set null,
  name text not null,
  city text not null,
  state text,
  official_email_domain text,
  description text,
  website_url text,
  student_count integer default 0,
  is_verified boolean default false,
  created_at timestamptz default now()
);

-- 3. COMPANIES
create table if not exists companies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete set null,
  name text not null,
  industry text not null,
  account_type text check (account_type in ('sponsor', 'advertising_partner', 'service_partner')) default 'sponsor',
  city text,
  website_url text,
  description text,
  is_verified boolean default false,
  created_at timestamptz default now()
);

-- 4. VENDORS
create table if not exists vendors (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete set null,
  business_name text not null,
  category text not null,
  city text not null,
  starting_price integer not null default 0,
  description text,
  portfolio_urls text[] default '{}',
  rating numeric(2,1) default 4.5,
  review_count integer default 0,
  is_featured boolean default false,
  is_verified boolean default false,
  created_at timestamptz default now()
);

-- 5. EVENTS
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references profiles(id) on delete set null,
  college_id uuid references colleges(id) on delete set null,
  title text not null,
  organiser_name text not null,
  category text not null,
  city text not null,
  venue text not null,
  event_date date not null,
  event_time text,
  mode text check (mode in ('Offline', 'Online', 'Hybrid')) default 'Offline',
  is_free boolean default true,
  price integer default 0,
  capacity integer default 500,
  description text not null,
  schedule jsonb default '[]'::jsonb,
  tags text[] default '{}',
  image_url text,
  status text check (status in ('published', 'draft', 'reported', 'archived')) default 'published',
  created_at timestamptz default now()
);

-- 6. REGISTRATIONS (STRICTLY PRIVATE!)
create table if not exists registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete set null,
  attendee_id text not null,
  attendee_name text not null,
  attendee_email text not null,
  attendee_phone text,
  ticket_code text unique not null,
  checked_in boolean default false,
  checked_in_at timestamptz,
  certificate_issued boolean default false,
  created_at timestamptz default now()
);

-- SAFE VIEW: Exposes ONLY the registration number (ticket_code) & check-in status.
-- Personal details (name, email, phone, member_id) are NEVER included!
create or replace view public.event_registration_numbers as
select
  event_id,
  ticket_code as registration_number,
  checked_in,
  created_at
from public.registrations;

-- 7. SPONSORSHIPS
create table if not exists sponsorships (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id) on delete cascade,
  college_id uuid references colleges(id) on delete set null,
  created_by uuid references profiles(id) on delete set null,
  title text not null,
  organiser_name text not null,
  city text not null,
  category text not null,
  expected_audience integer default 1000,
  tiers jsonb default '[]'::jsonb,
  deadline date,
  status text check (status in ('open', 'closed')) default 'open',
  created_at timestamptz default now()
);

-- 8. SPONSORSHIP APPLICATIONS
create table if not exists sponsorship_applications (
  id uuid primary key default gen_random_uuid(),
  sponsorship_id uuid references sponsorships(id) on delete cascade not null,
  company_id uuid references companies(id) on delete set null,
  submitted_by uuid references profiles(id) on delete set null,
  company_name text not null,
  proposed_tier text not null,
  offer_amount integer not null,
  message text,
  status text check (status in ('pending', 'accepted', 'negotiating', 'rejected')) default 'pending',
  created_at timestamptz default now()
);

-- 9. SERVICES
create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid references vendors(id) on delete cascade not null,
  name text not null,
  description text,
  price integer not null,
  unit text default 'per event',
  created_at timestamptz default now()
);

-- 10. ENQUIRIES
create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid references vendors(id) on delete set null,
  sender_id uuid references profiles(id) on delete set null,
  sender_name text not null,
  sender_email text not null,
  event_type text,
  event_date date,
  budget integer,
  message text not null,
  status text check (status in ('new', 'replied', 'closed')) default 'new',
  created_at timestamptz default now()
);

-- 11. REVIEWS
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid references vendors(id) on delete cascade,
  reviewer_id uuid references profiles(id) on delete set null,
  reviewer_name text not null,
  rating integer check (rating >= 1 and rating <= 5) not null,
  comment text,
  created_at timestamptz default now()
);

-- 12. SUBSCRIPTIONS
create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  plan_code text not null,
  status text check (status in ('active', 'cancelled', 'expired')) default 'active',
  started_at timestamptz default now(),
  ends_at timestamptz
);

-- 13. PAYMENTS
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete set null,
  purpose text not null,
  amount_inr integer not null,
  provider text default 'razorpay',
  provider_payment_id text,
  status text check (status in ('pending', 'paid', 'failed', 'refunded')) default 'pending',
  created_at timestamptz default now()
);

-- 14. NOTIFICATIONS
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  body text,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- 15. FAMILY EVENTS (includes custom occasion & invitation image URL/data!)
create table if not exists family_events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete cascade,
  title text not null,
  occasion text not null,
  event_date date,
  venue text,
  theme text default 'champagne',
  invitation_image_url text,
  invitation_message text,
  guests jsonb default '[]'::jsonb,
  checklist jsonb default '[]'::jsonb,
  budget_items jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) — ONE USER'S DETAILS ARE NEVER SHOWN TO ANOTHER!
-- =============================================================================
alter table profiles enable row level security;
alter table events enable row level security;
alter table vendors enable row level security;
alter table sponsorships enable row level security;
alter table registrations enable row level security;
alter table enquiries enable row level security;
alter table sponsorship_applications enable row level security;
alter table family_events enable row level security;
alter table payments enable row level security;
alter table notifications enable row level security;

create policy "Public can view published events" on events for select using (status = 'published');
create policy "Public can view vendors" on vendors for select using (true);
create policy "Public can view open sponsorships" on sponsorships for select using (status = 'open');

create policy "Users view own profile or admin" on profiles for select using (auth.uid() = id or public.is_admin());
create policy "Users update own profile" on profiles for update using (auth.uid() = id);

-- Full registration details: ONLY the user who submitted it OR the Website Owner!
-- Other users/organisers use the safe view `event_registration_numbers` (ticket_code only).
create policy "Insert own registration" on registrations for insert with check (auth.uid() = user_id);
create policy "Only self or admin reads personal registration details" on registrations for select using (
  auth.uid() = user_id or public.is_admin()
);
create policy "Owner updates check-in" on registrations for update using (public.is_admin());

create policy "Owner accesses family events" on family_events for all using (auth.uid() = owner_id or public.is_admin());
create policy "Create enquiry" on enquiries for insert with check (true);
create policy "Only sender, target vendor, or admin views enquiry" on enquiries for select using (
  auth.uid() = sender_id
  or public.is_admin()
  or exists (select 1 from public.vendors v where v.id = enquiries.vendor_id and v.owner_id = auth.uid())
);
create policy "Only submitter, organiser, or admin views application" on sponsorship_applications for select using (
  auth.uid() = submitted_by
  or public.is_admin()
  or exists (select 1 from public.sponsorships s where s.id = sponsorship_applications.sponsorship_id and s.created_by = auth.uid())
);
create policy "Own payments" on payments for select using (auth.uid() = user_id or public.is_admin());
create policy "Own notifications" on notifications for select using (auth.uid() = user_id or public.is_admin());
