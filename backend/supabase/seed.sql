-- ============================================================================
-- MIND SAFE SPEAK FREE — SEED DATA
-- Seed Official Rooms & Verified Mental Health Resources
-- ============================================================================

-- Seed 4 Official Community Rooms
INSERT INTO public.rooms (id, slug, name, topic, description, theme, theme_key)
VALUES
    ('calm-waves', 'calm-waves', 'Calm Waves', 'Anxiety, overwhelm & seeking tranquil ocean breath', 'Anxiety, overwhelm & seeking tranquil ocean breath', 'ocean', 'calm_waves'),
    ('study-lamp', 'study-lamp', 'Study Lamp', 'Academic pressure, exam burnout & quiet study companionship', 'Academic pressure, exam burnout & quiet study companionship', 'study', 'study_lamp'),
    ('campfire-night', 'campfire-night', 'Campfire Night', 'Late-night insomnia, loneliness & warm crackling comfort', 'Late-night insomnia, loneliness & warm crackling comfort', 'campfire', 'campfire_night'),
    ('quiet-forest', 'quiet-forest', 'Quiet Forest', 'Deep decompression, gentle presence & sensory calm', 'Deep decompression, gentle presence & sensory calm', 'forest', 'quiet_forest')
ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    name = EXCLUDED.name,
    topic = EXCLUDED.topic,
    description = EXCLUDED.description,
    theme = EXCLUDED.theme,
    theme_key = EXCLUDED.theme_key;

-- Seed Verified Mental Health Resources
INSERT INTO public.resources (title, category, description, url, contact_phone, is_featured)
VALUES
    (
        'Tele-MANAS (Tele Mental Health Assistance and Networking Across States)',
        'Crisis Helpline',
        '24/7 free, confidential mental health tele-counseling service launched by the Government of India with support in 20+ languages.',
        'https://telemanas.mohfw.gov.in',
        '14416',
        TRUE
    ),
    (
        'Vandrevala Foundation Helpline',
        'Counseling Helpline',
        'Free psychological counseling and crisis intervention available 24/7 across India with trained mental health professionals.',
        'https://www.vandrevalafoundation.com',
        '+91 9999 666 555',
        TRUE
    ),
    (
        'KIRAN Mental Health Helpline',
        'Government Service',
        '24/7 toll-free mental health rehabilitation helpline offering primary counseling, stress management, and psychological support.',
        'https://disabilityaffairs.gov.in',
        '1800-599-0019',
        TRUE
    ),
    (
        'National Emergency Response Support System (ERSS)',
        'Emergency Medical',
        'Single unified 24/7 emergency response number for immediate physical safety, casualty, and medical dispatch across India.',
        'https://112.gov.in',
        '112',
        TRUE
    ),
    (
        'Box Breathing & Grounding Guide',
        'Self Care',
        'Clinical 4-4-4-4 physiological parasympathetic reset guide for panic attacks and acute anxiety episodes.',
        NULL,
        NULL,
        FALSE
    );
