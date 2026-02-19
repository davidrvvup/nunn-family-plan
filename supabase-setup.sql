-- ============================================
-- Nunn Family Plan — Supabase Setup
-- Run this in your Supabase SQL Editor
-- Dashboard → SQL Editor → New Query → Paste → Run
-- ============================================

-- 1. Plan state table (shared checklist data)
CREATE TABLE IF NOT EXISTS plan_state (
  id TEXT PRIMARY KEY,
  checked JSONB DEFAULT '{}'::jsonb,
  notes JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Memorial entries table (tribute wall)
CREATE TABLE IF NOT EXISTS memorial_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  author TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'memory',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable Row Level Security (required by Supabase)
ALTER TABLE plan_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE memorial_entries ENABLE ROW LEVEL SECURITY;

-- 4. Allow public read/write (no auth needed — family tool)
-- Plan state: anyone with the link can read and update
CREATE POLICY "Allow public read on plan_state"
  ON plan_state FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert on plan_state"
  ON plan_state FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update on plan_state"
  ON plan_state FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Memorial entries: anyone can read and insert
CREATE POLICY "Allow public read on memorial_entries"
  ON memorial_entries FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert on memorial_entries"
  ON memorial_entries FOR INSERT
  WITH CHECK (true);

-- 5. Enable realtime for both tables
-- Go to Dashboard → Database → Replication and enable both tables
-- OR run this (requires supabase_admin role):
ALTER PUBLICATION supabase_realtime ADD TABLE plan_state;
ALTER PUBLICATION supabase_realtime ADD TABLE memorial_entries;

-- ============================================
-- Done! Your tables are ready.
-- ============================================
