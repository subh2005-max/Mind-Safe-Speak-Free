-- ============================================================================
-- MIND SAFE SPEAK FREE — DATABASE SCHEMA MIGRATION 001
-- PostgreSQL / Supabase Schema Definition
-- Privacy-Preserving Architecture
-- ============================================================================

-- Enable pgcrypto for UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. PROFILES (Anonymous public identities decoupled from auth.users email)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    alias VARCHAR(40) NOT NULL UNIQUE,
    mascot VARCHAR(30) NOT NULL DEFAULT 'otter',
    is_muted BOOLEAN NOT NULL DEFAULT FALSE,
    mute_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_alias ON public.profiles(alias);

-- 2. OFFICIAL PEER COMMUNITY ROOMS
CREATE TABLE IF NOT EXISTS public.rooms (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    topic TEXT NOT NULL,
    theme VARCHAR(30) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. ROOM MEMBERSHIPS
CREATE TABLE IF NOT EXISTS public.room_memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    room_id VARCHAR(50) NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
    joined_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_user_room UNIQUE(user_id, room_id)
);

CREATE INDEX IF NOT EXISTS idx_room_memberships_user ON public.room_memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_room_memberships_room ON public.room_memberships(room_id);

-- 4. MESSAGES (Public peer chat with server-side moderation flag)
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_id VARCHAR(50) NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    sender_alias VARCHAR(40) NOT NULL,
    sender_mascot VARCHAR(30) NOT NULL,
    content TEXT NOT NULL,
    moderation_status VARCHAR(20) NOT NULL DEFAULT 'pass' CHECK (moderation_status IN ('pass', 'hold', 'blocked', 'flagged')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_messages_room_time ON public.messages(room_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_moderation ON public.messages(moderation_status);

-- 5. MESSAGE REPORTS (Confidential student reporting queue)
CREATE TABLE IF NOT EXISTS public.message_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    message_id UUID NOT NULL REFERENCES public.messages(id) ON DELETE CASCADE,
    reporter_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    reason VARCHAR(50) NOT NULL,
    details TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'actioned', 'dismissed')),
    action_taken VARCHAR(50),
    actioned_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    actioned_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_reports_status ON public.message_reports(status);

-- 6. MODERATION ACTIONS & AUDIT LOG
CREATE TABLE IF NOT EXISTS public.moderation_actions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    moderator_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    target_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    action VARCHAR(50) NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 7. USER STRIKES
CREATE TABLE IF NOT EXISTS public.user_strikes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    action_type VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_user_strikes_user_time ON public.user_strikes(user_id, created_at DESC);

-- 8. INTAKE RESULTS (Stores ONLY resulting severity band and timestamp — NO individual answers)
CREATE TABLE IF NOT EXISTS public.intake_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    band VARCHAR(20) NOT NULL CHECK (band IN ('low', 'moderate', 'high', 'crisis')),
    score INTEGER NOT NULL,
    evaluated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_intake_user ON public.intake_results(user_id);

-- 9. CRISIS EVENTS (Minimum audit data — NEVER stores crisis message content)
CREATE TABLE IF NOT EXISTS public.crisis_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    severity VARCHAR(20) NOT NULL,
    category VARCHAR(50),
    detected_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 10. VOLUNTEERS (Student peer supporters)
CREATE TABLE IF NOT EXISTS public.volunteers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    skills TEXT[] DEFAULT '{}',
    status VARCHAR(30) NOT NULL DEFAULT 'pending_verification',
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 11. VOLUNTEER ALERTS
CREATE TABLE IF NOT EXISTS public.volunteer_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requested_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    room_id VARCHAR(50) NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    urgency VARCHAR(20) NOT NULL DEFAULT 'medium',
    status VARCHAR(20) NOT NULL DEFAULT 'open',
    claimed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 12. MENTAL WELLNESS RESOURCES
CREATE TABLE IF NOT EXISTS public.resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    url TEXT,
    contact_phone VARCHAR(50),
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 13. USER PREFERENCES
CREATE TABLE IF NOT EXISTS public.user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    theme VARCHAR(20) NOT NULL DEFAULT 'dark',
    reduced_motion BOOLEAN NOT NULL DEFAULT FALSE,
    sound_effects BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 14. COMMUNITY GUIDELINE ACCEPTANCES
CREATE TABLE IF NOT EXISTS public.guideline_acceptances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    version VARCHAR(20) NOT NULL,
    accepted_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_user_guideline_version UNIQUE(user_id, version)
);
