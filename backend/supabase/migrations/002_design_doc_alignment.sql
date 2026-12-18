-- ============================================================================
-- MIND SAFE SPEAK FREE – DATABASE MIGRATION 002
-- Aligns schema with Design Document v1 specifications
-- Adds: allowed_domains, client_msg_id, companion_traces, crisis_alerts
-- Modifies: profiles (companion_key, role, guidelines_accepted_at)
-- ============================================================================

-- 1. ALLOWED DOMAINS (Design Doc Section 6)
-- Email domains that may sign up; enforced by auth hook/trigger
CREATE TABLE IF NOT EXISTS public.allowed_domains (
    domain TEXT PRIMARY KEY,
    college_name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.allowed_domains ENABLE ROW LEVEL SECURITY;

-- Only admins can manage allowed domains
CREATE POLICY "Admins can manage allowed domains"
ON public.allowed_domains FOR ALL
TO authenticated
USING (
  coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') = 'admin'
);

-- Authenticated users can read (for domain validation display)
CREATE POLICY "Authenticated users can read allowed domains"
ON public.allowed_domains FOR SELECT
TO authenticated
USING (true);

-- Seed default Indian college domains
INSERT INTO public.allowed_domains (domain, college_name) VALUES
    ('edu.in', 'Indian Educational Institutions (.edu.in)'),
    ('ac.in', 'Indian Academic Institutions (.ac.in)'),
    ('bits-pilani.ac.in', 'BITS Pilani'),
    ('iitd.ac.in', 'IIT Delhi'),
    ('iitb.ac.in', 'IIT Bombay'),
    ('du.ac.in', 'Delhi University')
ON CONFLICT (domain) DO NOTHING;

-- 2. Add companion_key and guidelines_accepted_at to profiles
-- (Design Doc specifies companion_key on profiles, and guidelines_accepted_at)
ALTER TABLE public.profiles
    ADD COLUMN IF NOT EXISTS companion_key VARCHAR(20) DEFAULT 'mellow'
        CHECK (companion_key IN ('mellow', 'clover', 'juno')),
    ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'student'
        CHECK (role IN ('student', 'volunteer', 'moderator', 'admin')),
    ADD COLUMN IF NOT EXISTS guidelines_accepted_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS avatar_key VARCHAR(30) DEFAULT 'otter',
    ADD COLUMN IF NOT EXISTS strikes INTEGER NOT NULL DEFAULT 0;

-- 3. Add client_msg_id for idempotent messages (Design Doc Section 5, 7)
ALTER TABLE public.messages
    ADD COLUMN IF NOT EXISTS client_msg_id UUID;

-- Create unique constraint for idempotent message delivery
-- Using (sender_id, client_msg_id) as the idempotency key
CREATE UNIQUE INDEX IF NOT EXISTS idx_messages_idempotent
    ON public.messages (sender_id, client_msg_id)
    WHERE client_msg_id IS NOT NULL;

-- 4. CRISIS ALERTS (Design Doc Section 6)
-- Volunteer alerts with optional consented location
CREATE TABLE IF NOT EXISTS public.crisis_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'assigned', 'resolved', 'expired')),
    assigned_to UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    consent_location BOOLEAN NOT NULL DEFAULT FALSE,
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    resolved_at TIMESTAMPTZ,
    location_cleared_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_crisis_alerts_user ON public.crisis_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_crisis_alerts_status ON public.crisis_alerts(status);

ALTER TABLE public.crisis_alerts ENABLE ROW LEVEL SECURITY;

-- Students can see only their own alerts
CREATE POLICY "Students can view own crisis alerts"
ON public.crisis_alerts FOR SELECT
TO authenticated
USING (user_id = auth.uid());

-- Moderators/admins can view all alerts
CREATE POLICY "Moderators can view all crisis alerts"
ON public.crisis_alerts FOR ALL
TO authenticated
USING (
  coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') IN ('moderator', 'admin')
);

-- 5. COMPANION TRACES (Design Doc Section 4 – privacy-preserving trace metadata)
-- Stores pipeline trace data WITHOUT message text or companion transcripts
CREATE TABLE IF NOT EXISTS public.companion_traces (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    step VARCHAR(50) NOT NULL,
    result VARCHAR(50) NOT NULL,
    duration_ms INTEGER,
    reason_code VARCHAR(100),
    prompt_version VARCHAR(20),
    model VARCHAR(50),
    validation_outcome VARCHAR(50),
    tool_suggested VARCHAR(50),
    fallback_used BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_companion_traces_user ON public.companion_traces(user_id, created_at DESC);

ALTER TABLE public.companion_traces ENABLE ROW LEVEL SECURITY;

-- Only admins can view companion traces
CREATE POLICY "Admins can view companion traces"
ON public.companion_traces FOR SELECT
TO authenticated
USING (
  coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') = 'admin'
);

-- 6. Update RLS on profiles to restrict what students can update
-- Students must NOT be able to change role, strikes, mute status, or moderation data
-- Revoke general update and grant only cosmetic fields
DO $$
BEGIN
  -- Try to revoke update on profiles from authenticated
  -- This may fail if already done, so we wrap in exception handler
  EXECUTE 'REVOKE UPDATE ON public.profiles FROM authenticated';
  EXECUTE 'GRANT UPDATE (alias, mascot, avatar_key, companion_key) ON public.profiles TO authenticated';
EXCEPTION WHEN OTHERS THEN
  -- Ignore if already restricted
  NULL;
END $$;

-- 7. Messages RLS: enforce guidelines acceptance for reading messages
-- Drop and recreate the existing policy to add guidelines check
DROP POLICY IF EXISTS "Passed messages are viewable by authenticated students" ON public.messages;
CREATE POLICY "Visible messages readable by guideline-accepting students"
ON public.messages FOR SELECT
TO authenticated
USING (
  moderation_status = 'pass'
  AND EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.user_id = auth.uid()
    AND p.guidelines_accepted_at IS NOT NULL
  )
);

-- 8. Realtime configuration
-- Enable Realtime on messages table so subscribers get visible messages only
-- (The RLS policy above already restricts to moderation_status = 'pass')
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;

-- 9. Domain enforcement trigger (Design Doc Section 6)
-- Verifies email domain on new auth.users insert
CREATE OR REPLACE FUNCTION public.enforce_college_domain()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.allowed_domains d
    WHERE lower(split_part(NEW.email, '@', 2)) = d.domain
       OR lower(split_part(NEW.email, '@', 2)) LIKE '%.' || d.domain
  ) THEN
    RAISE EXCEPTION 'Email domain not allowed for registration';
  END IF;
  RETURN NEW;
END $$;

-- NOTE: Creating triggers on auth.users requires superuser in Supabase.
-- If this trigger cannot be applied, use Supabase Auth Hooks instead.
-- See docs/decisions.md ADR-006 for the documented fallback approach.
-- DROP TRIGGER IF EXISTS enforce_domain ON auth.users;
-- CREATE TRIGGER enforce_domain BEFORE INSERT ON auth.users
--   FOR EACH ROW EXECUTE FUNCTION public.enforce_college_domain();
