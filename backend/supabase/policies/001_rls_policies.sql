-- ============================================================================
-- MIND SAFE SPEAK FREE — ROW-LEVEL SECURITY (RLS) POLICIES
-- Zero-Trust Student Privacy & Realtime Security
-- ============================================================================

-- Enable RLS across all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.room_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.message_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.moderation_actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_strikes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.intake_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crisis_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.volunteers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.volunteer_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guideline_acceptances ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- PROFILES POLICIES
-- Anyone authenticated can view public aliases & mascots (for chat avatar rendering)
-- Students can only update their own profile
-- ----------------------------------------------------------------------------
CREATE POLICY "Public profiles are viewable by authenticated users"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- ROOMS POLICIES
-- Active rooms are readable by anyone authenticated
-- ----------------------------------------------------------------------------
CREATE POLICY "Rooms viewable by authenticated students"
ON public.rooms FOR SELECT
TO authenticated
USING (is_active = true);

-- ----------------------------------------------------------------------------
-- MESSAGES POLICIES
-- Read: Only messages with moderation_status = 'pass' are visible in chat
-- Insert: Students can insert their own messages with server-moderated status
-- ----------------------------------------------------------------------------
CREATE POLICY "Passed messages are viewable by authenticated students"
ON public.messages FOR SELECT
TO authenticated
USING (moderation_status = 'pass');

CREATE POLICY "Students can post messages with their own sender_id"
ON public.messages FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = sender_id);

-- ----------------------------------------------------------------------------
-- MESSAGE REPORTS POLICIES
-- Students can insert reports on inappropriate messages
-- Only moderators/admins can view and action reports
-- ----------------------------------------------------------------------------
CREATE POLICY "Students can submit message reports"
ON public.message_reports FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = reporter_id);

CREATE POLICY "Moderators can view and manage reports"
ON public.message_reports FOR ALL
TO authenticated
USING (
  coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') IN ('moderator', 'admin')
);

-- ----------------------------------------------------------------------------
-- INTAKE RESULTS POLICIES
-- Students can ONLY view and insert their own intake results
-- ----------------------------------------------------------------------------
CREATE POLICY "Students can view only their own intake history"
ON public.intake_results FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Students can insert their own intake result"
ON public.intake_results FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- CRISIS EVENTS POLICIES
-- Strict privacy: Events are insertable, but only accessible by safety admins
-- ----------------------------------------------------------------------------
CREATE POLICY "Crisis events viewable only by safety admins"
ON public.crisis_events FOR SELECT
TO authenticated
USING (
  coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), 'student') = 'admin'
);

-- ----------------------------------------------------------------------------
-- RESOURCES POLICIES
-- Mental health resources are public to all authenticated users
-- ----------------------------------------------------------------------------
CREATE POLICY "Resources viewable by authenticated students"
ON public.resources FOR SELECT
TO authenticated
USING (true);
