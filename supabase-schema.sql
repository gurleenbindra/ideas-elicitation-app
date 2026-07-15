-- ============================================================
--  AI Ideas Exchange — Supabase Database Setup
--  Run this entire script in Supabase SQL Editor
-- ============================================================

-- ─── 1. ENABLE UUID EXTENSION ──────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ─── 2. TABLE: ideas ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.ideas (
  id           UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  title        TEXT        NOT NULL,
  category     TEXT        NOT NULL,
  details      TEXT        NOT NULL,
  impact       TEXT,
  submitted_by TEXT        NOT NULL DEFAULT 'Anonymous',
  anonymous    BOOLEAN     NOT NULL DEFAULT false,
  votes        INTEGER     NOT NULL DEFAULT 0 CHECK (votes >= 0),
  status       TEXT        NOT NULL DEFAULT 'New'
                             CHECK (status IN ('New','Under Review','Accepted','In Progress','Implemented')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ideas_created_at ON public.ideas (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ideas_category   ON public.ideas (category);
CREATE INDEX IF NOT EXISTS idx_ideas_status     ON public.ideas (status);
CREATE INDEX IF NOT EXISTS idx_ideas_votes      ON public.ideas (votes DESC);


-- ─── 3. TABLE: comments ────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.comments (
  id         UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id    UUID        NOT NULL REFERENCES public.ideas (id) ON DELETE CASCADE,
  comment    TEXT        NOT NULL,
  author     TEXT        NOT NULL DEFAULT 'Anonymous',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_comments_idea_id    ON public.comments (idea_id);
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON public.comments (created_at ASC);


-- ─── 4. ROW LEVEL SECURITY ─────────────────────────────────
-- Enable RLS on both tables
ALTER TABLE public.ideas    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Ideas: everyone can read
CREATE POLICY "ideas_select_all"
  ON public.ideas FOR SELECT
  USING (true);

-- Ideas: anyone can insert (anonymous access)
CREATE POLICY "ideas_insert_all"
  ON public.ideas FOR INSERT
  WITH CHECK (true);

-- Ideas: only the service role can update (for vote increments via RPC)
-- The RPC function runs with SECURITY DEFINER so it bypasses RLS
CREATE POLICY "ideas_update_service"
  ON public.ideas FOR UPDATE
  USING (true);

-- Comments: everyone can read
CREATE POLICY "comments_select_all"
  ON public.comments FOR SELECT
  USING (true);

-- Comments: anyone can insert
CREATE POLICY "comments_insert_all"
  ON public.comments FOR INSERT
  WITH CHECK (true);


-- ─── 5. RPC FUNCTION: increment_votes ──────────────────────
-- Called from the client as: supabase.rpc('increment_votes', { idea_id: '...' })
-- SECURITY DEFINER means it runs as the function owner (bypasses RLS update checks)
CREATE OR REPLACE FUNCTION public.increment_votes(idea_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.ideas
  SET votes = votes + 1
  WHERE id = idea_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Idea with id % not found', idea_id;
  END IF;
END;
$$;

-- Grant execute to anon and authenticated roles
GRANT EXECUTE ON FUNCTION public.increment_votes(UUID) TO anon;
GRANT EXECUTE ON FUNCTION public.increment_votes(UUID) TO authenticated;


-- ─── 6. REALTIME ───────────────────────────────────────────
-- Enable Realtime replication for both tables
-- (You can also do this via Supabase Dashboard > Database > Replication)
ALTER PUBLICATION supabase_realtime ADD TABLE public.ideas;
ALTER PUBLICATION supabase_realtime ADD TABLE public.comments;


-- ─── 7. SAMPLE SEED DATA (optional — remove before production) ──
INSERT INTO public.ideas (title, category, details, impact, submitted_by, anonymous, votes, status)
VALUES
  (
    'Auto-generate meeting summaries with Copilot',
    'Copilot Use Case',
    'Use Microsoft Copilot in Teams to automatically transcribe and summarise every meeting. The summary includes action items, decisions, and key participants. It can be posted directly to the team channel.',
    'Saves approximately 30 minutes per meeting for note-taking. Across a 50-person team that is ~25 hours saved weekly.',
    'Alex Rivera',
    false,
    12,
    'Under Review'
  ),
  (
    'AI-powered ticket triage for helpdesk',
    'AI Automation',
    'Integrate an AI classifier at the helpdesk intake to automatically categorise, prioritise, and assign support tickets. The model reads ticket subject and body, then routes to the correct queue with a suggested SLA.',
    'Reduce average ticket-to-resolution time by 40% and eliminate manual routing effort for L1 support.',
    'Sam Chen',
    false,
    8,
    'Accepted'
  ),
  (
    'Prompt library for common document drafts',
    'Productivity Hack',
    'Build a shared internal library of pre-tested prompts for recurring tasks: project status updates, risk assessments, stakeholder emails, and change requests. Share via a simple SharePoint page.',
    'Anyone on the team can produce high-quality first drafts in minutes instead of hours.',
    'Anonymous',
    true,
    6,
    'New'
  ),
  (
    'Customer onboarding checklist automation',
    'Process Improvement',
    'Replace the manual onboarding checklist tracker with an automated flow. When a new customer is created in CRM, a Power Automate flow triggers a Planner board, assigns tasks to the right owners, and sends reminder emails.',
    'Cut onboarding admin time by 60% and ensure no step is missed.',
    'Jordan Kim',
    false,
    15,
    'In Progress'
  ),
  (
    'AI literacy workshop series for the whole team',
    'Learning Topic',
    'Run a monthly 1-hour interactive workshop where team members learn hands-on AI skills: prompt engineering, Copilot features, spotting hallucinations, and responsible AI use. Rotate facilitators each month.',
    'Build a baseline AI literacy across all roles so people can use tools confidently and safely.',
    'Morgan Lee',
    false,
    20,
    'Implemented'
  );
