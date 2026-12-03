-- ============================================================================
-- ভাড়া খাতা (Vara Khata) — Supabase PostgreSQL Cloud Database Schema
-- Run this entire script ONCE inside Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Registered Landlord Accounts (Cross-device login & registration)
CREATE TABLE IF NOT EXISTS public.vk_users (
  id TEXT PRIMARY KEY,
  phone TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL DEFAULT '',
  property_name TEXT NOT NULL DEFAULT '',
  property_address TEXT NOT NULL DEFAULT '',
  referred_by_agent_code TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Per-Landlord Cloud Workspace (All buildings, flats, tenants, bills, payments, expenses, notices, parking)
CREATE TABLE IF NOT EXISTS public.vk_user_workspaces (
  user_id TEXT PRIMARY KEY REFERENCES public.vk_users(id) ON DELETE CASCADE,
  properties JSONB NOT NULL DEFAULT '[]'::jsonb,
  flats JSONB NOT NULL DEFAULT '[]'::jsonb,
  tenants JSONB NOT NULL DEFAULT '[]'::jsonb,
  bills JSONB NOT NULL DEFAULT '[]'::jsonb,
  payments JSONB NOT NULL DEFAULT '[]'::jsonb,
  expenses JSONB NOT NULL DEFAULT '[]'::jsonb,
  notices JSONB NOT NULL DEFAULT '[]'::jsonb,
  parking_slots JSONB NOT NULL DEFAULT '[]'::jsonb,
  reminder_settings JSONB,
  reminder_logs JSONB NOT NULL DEFAULT '[]'::jsonb,
  subscription JSONB,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Global Subscription Payment Requests (Visible in /admin from anywhere)
CREATE TABLE IF NOT EXISTS public.vk_subscription_requests (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  user_name TEXT NOT NULL,
  user_phone TEXT NOT NULL,
  property_name TEXT NOT NULL DEFAULT '',
  plan_id TEXT NOT NULL,
  plan_name TEXT NOT NULL,
  amount NUMERIC NOT NULL DEFAULT 0,
  method TEXT NOT NULL DEFAULT 'bkash',
  sender_phone TEXT NOT NULL DEFAULT '',
  trx_id TEXT NOT NULL DEFAULT '',
  submitted_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Business Partner / Agent Accounts
CREATE TABLE IF NOT EXISTS public.vk_partner_agents (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  nid TEXT NOT NULL,
  district TEXT NOT NULL DEFAULT '',
  payout_method TEXT NOT NULL DEFAULT 'bkash',
  payout_number TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL,
  approved_at TEXT
);

-- 5. Agent-Referred Landlords & Progressive Commission Ledger
CREATE TABLE IF NOT EXISTS public.vk_referred_landlords (
  id TEXT PRIMARY KEY,
  agent_code TEXT NOT NULL,
  landlord_name TEXT NOT NULL,
  landlord_phone TEXT UNIQUE NOT NULL,
  building_name TEXT NOT NULL DEFAULT '',
  plan_id TEXT NOT NULL DEFAULT 'free',
  plan_name TEXT NOT NULL DEFAULT 'বেসিক প্ল্যান (ফ্রি)',
  plan_price NUMERIC NOT NULL DEFAULT 0,
  payment_status TEXT NOT NULL DEFAULT 'free',
  commission_rate NUMERIC NOT NULL DEFAULT 0,
  commission_amount NUMERIC NOT NULL DEFAULT 0,
  joined_at TEXT NOT NULL,
  approved_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_vk_referred_agent_code ON public.vk_referred_landlords(agent_code);

-- 6. Partner Withdrawal Requests (bKash / Nagad)
CREATE TABLE IF NOT EXISTS public.vk_partner_withdrawals (
  id TEXT PRIMARY KEY,
  agent_code TEXT NOT NULL,
  agent_name TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  method TEXT NOT NULL DEFAULT 'bkash',
  payout_number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  requested_at TEXT NOT NULL,
  paid_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_vk_withdrawals_agent_code ON public.vk_partner_withdrawals(agent_code);

-- 7. Global Website CMS Content (Admin edits reflect for all visitors)
CREATE TABLE IF NOT EXISTS public.vk_site_content (
  id TEXT PRIMARY KEY,
  content JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Daily Health-Check Keep-Alive Table (Prevents Free-Tier 7-Day Pause)
CREATE TABLE IF NOT EXISTS public.vk_health_pings (
  id TEXT PRIMARY KEY,
  last_ping_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.vk_health_pings (id, last_ping_at)
VALUES ('primary', NOW())
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- Enable Data API Access & Row-Level Security Policies
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO anon, authenticated;

ALTER TABLE public.vk_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vk_user_workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vk_subscription_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vk_partner_agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vk_referred_landlords ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vk_partner_withdrawals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vk_site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vk_health_pings ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'vk_users',
    'vk_user_workspaces',
    'vk_subscription_requests',
    'vk_partner_agents',
    'vk_referred_landlords',
    'vk_partner_withdrawals',
    'vk_site_content',
    'vk_health_pings'
  ]
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS "allow_app_access_%s" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "allow_app_access_%s" ON public.%I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);',
      tbl, tbl
    );
  END LOOP;
END $$;
