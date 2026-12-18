export const ALLOWED_MASCOTS = [
  'otter',
  'bunny',
  'elephant',
  'cat',
  'bear',
  'fox',
  'penguin',
  'capybara',
  'deer',
  'panda',
  'whale',
  'hedgehog'
] as const;

export const OFFICIAL_ROOMS = [
  {
    id: 'calm-waves',
    slug: 'calm-waves',
    name: 'Calm Waves',
    topic: 'Anxiety, overwhelm & seeking tranquil ocean breath',
    description: 'Anxiety, overwhelm & seeking tranquil ocean breath',
    theme: 'ocean',
    theme_key: 'calm_waves'
  },
  {
    id: 'study-lamp',
    slug: 'study-lamp',
    name: 'Study Lamp',
    topic: 'Academic pressure, exam burnout & quiet study companionship',
    description: 'Academic pressure, exam burnout & quiet study companionship',
    theme: 'study',
    theme_key: 'study_lamp'
  },
  {
    id: 'campfire-night',
    slug: 'campfire-night',
    name: 'Campfire Night',
    topic: 'Late-night insomnia, loneliness & warm crackling comfort',
    description: 'Late-night insomnia, loneliness & warm crackling comfort',
    theme: 'campfire',
    theme_key: 'campfire_night'
  },
  {
    id: 'quiet-forest',
    slug: 'quiet-forest',
    name: 'Quiet Forest',
    topic: 'Deep decompression, gentle presence & sensory calm',
    description: 'Deep decompression, gentle presence & sensory calm',
    theme: 'forest',
    theme_key: 'quiet_forest'
  }
] as const;

export const COMPANION_PROFILES = {
  mellow: {
    name: 'Mellow the Otter',
    tone: 'Playful, warm, light humour when safe, soothing, and grounded.',
    maxWords: 150
  },
  clover: {
    name: 'Clover the Bunny',
    tone: 'Gentle, quiet, slow, few words, patient, and deeply empathetic.',
    maxWords: 150
  },
  juno: {
    name: 'Juno the Elephant',
    tone: 'Steady, calm, protective, grounding, and reassuring.',
    maxWords: 150
  }
} as const;

export const ALLOWED_TOOLS = [
  'start_breathing',
  'open_journal',
  'suggest_room',
  'offer_volunteer'
] as const;

export const RULESET_VERSIONS = {
  crisis: '1.0.0',
  politeness: '1.0.0',
  intake: '1.0.0',
  guidelines: '1.0.0',
  prompt: '1.0.0'
} as const;

export const FEATURE_FLAGS = {
  companionEnabled: true,
  roomsEnabled: true,
  volunteerAlertsEnabled: true,
  classifierEnabled: false
} as const;

/**
 * Prototype helpline numbers.
 * IMPORTANT: Verify all numbers and crisis wording with a qualified counsellor
 * before any real student uses the application.
 */
export const VERIFIED_HELPLINES = [
  {
    name: 'Tele-MANAS (Govt of India)',
    number: '14416',
    hours: '24/7 Free & Confidential',
    languages: 'English, Hindi, and 20+ Regional Languages',
    verifiedForRelease: false
  },
  {
    name: 'Vandrevala Foundation',
    number: '+91 9999 666 555',
    hours: '24/7 Free Mental Health Counseling',
    languages: 'English, Hindi, Gujarati, Marathi',
    verifiedForRelease: false
  },
  {
    name: 'KIRAN (Govt Mental Health Helpline)',
    number: '1800-599-0019',
    hours: '24/7 Free Support',
    languages: 'Multiple Languages',
    verifiedForRelease: false
  },
  {
    name: 'National Emergency Response',
    number: '112',
    hours: '24/7 Pan-India Emergency Service',
    languages: 'All',
    verifiedForRelease: false
  }
] as const;
