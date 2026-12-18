-- ============================================================================
-- MIND SAFE SPEAK FREE – DATABASE MIGRATION 003
-- Completes Design Document v1 schema alignment, RLS policies, and retention helpers
-- Never edit already-applied migrations; add changes incrementally.
-- ============================================================================

-- 1. Align rooms table with Design Doc theme_key, slug, description
ALTER TABLE public.rooms
    ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE,
    ADD COLUMN IF NOT EXISTS theme_key VARCHAR(40),
    ADD COLUMN IF NOT EXISTS description TEXT;

UPDATE public.rooms SET
    slug = id,
    theme_key = CASE id
        WHEN 'calm-waves' THEN 'calm_waves'
        WHEN 'study-lamp' THEN 'study_lamp'
        WHEN 'campfire-night' THEN 'campfire_night'
        WHEN 'quiet-forest' THEN 'quiet_forest'
        ELSE theme
    END,
    description = COALESCE(description, topic)
WHERE slug IS NULL OR theme_key IS NULL;

-- 2. Align profiles with account_status for 3rd-strike removal pending moderator review
ALTER TABLE public.profiles
    ADD COLUMN IF NOT EXISTS account_status VARCHAR(30) NOT NULL DEFAULT 'active'
        CHECK (account_status IN ('active', 'muted', 'pending_removal', 'removed'));

-- 3. Align crisis_events with rule_id (Design Doc Section 6)
ALTER TABLE public.crisis_events
    ADD COLUMN IF NOT EXISTS rule_id VARCHAR(100);

-- 4. Align moderation_actions with message_id audit column
ALTER TABLE public.moderation_actions
    ADD COLUMN IF NOT EXISTS message_id UUID REFERENCES public.messages(id) ON DELETE SET NULL;

-- 5. Enforce one report per user per message (Design Doc Section 7)
CREATE UNIQUE INDEX IF NOT EXISTS idx_message_reports_unique_reporter
    ON public.message_reports (message_id, reporter_id);

-- 6. Complete RLS policies across all remaining tables (Zero-Trust, read-only for clients)
-- Client writes go strictly through the API (service role); direct client access is read-only.
DROP POLICY IF EXISTS "Students can post messages with their own sender_id" ON public.messages;
DROP POLICY IF EXISTS "Students can insert their own intake result" ON public.intake_results;
DROP POLICY IF EXISTS "Students can submit message reports" ON public.message_reports;

-- room_memberships (read-only own)
CREATE POLICY "Users can view their own room memberships"
ON public.room_memberships FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- moderation_actions (moderators/admins only)
CREATE POLICY "Moderators can view moderation actions"
ON public.moderation_actions FOR SELECT
TO authenticated
USING (
  coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') IN ('moderator', 'admin')
);

-- user_strikes (students can view own strikes; moderators can view all)
CREATE POLICY "Users can view own strikes"
ON public.user_strikes FOR SELECT
TO authenticated
USING (
  auth.uid() = user_id
  OR coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') IN ('moderator', 'admin')
);

-- volunteers (students can view own status; moderators/admins can view all)
CREATE POLICY "Users can view own volunteer status"
ON public.volunteers FOR SELECT
TO authenticated
USING (
  auth.uid() = user_id
  OR coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') IN ('moderator', 'admin')
);

-- volunteer_alerts (students can view own alerts; volunteers/moderators can view open alerts)
CREATE POLICY "Users can view own volunteer alerts"
ON public.volunteer_alerts FOR SELECT
TO authenticated
USING (
  auth.uid() = requested_by
  OR coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') IN ('volunteer', 'moderator', 'admin')
);

-- user_preferences (own preferences only)
CREATE POLICY "Users can manage own preferences"
ON public.user_preferences FOR ALL
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- guideline_acceptances (own acceptances only)
CREATE POLICY "Users can view own guideline acceptances"
ON public.guideline_acceptances FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- 7. Documented Data Retention Cleanup Function (Design Doc Section 6)
-- Schedule via pg_cron or Supabase scheduled edge function:
-- - Reports & mod actions: 90 days after resolution
-- - Crisis alert location: resolved_at + 24 hours (lat/lng cleared)
-- - Crisis events: 12 months without text
CREATE OR REPLACE FUNCTION public.run_retention_cleanup()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Clear crisis_alerts location 24 hours after resolution
  UPDATE public.crisis_alerts
  SET lat = NULL,
      lng = NULL,
      consent_location = FALSE,
      location_cleared_at = timezone('utc'::text, now())
  WHERE resolved_at IS NOT NULL
    AND location_cleared_at IS NULL
    AND resolved_at < timezone('utc'::text, now()) - INTERVAL '24 hours';

  -- Delete resolved reports after 90 days
  DELETE FROM public.message_reports
  WHERE status IN ('actioned', 'dismissed')
    AND actioned_at IS NOT NULL
    AND actioned_at < timezone('utc'::text, now()) - INTERVAL '90 days';

  -- Delete moderation actions after 90 days
  DELETE FROM public.moderation_actions
  WHERE created_at < timezone('utc'::text, now()) - INTERVAL '90 days';

  -- Delete crisis_events after 12 months
  DELETE FROM public.crisis_events
  WHERE detected_at < timezone('utc'::text, now()) - INTERVAL '12 months';
END $$;
