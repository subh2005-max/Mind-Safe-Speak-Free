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
    name: 'Calm Waves',
    topic: 'Anxiety, overwhelm & seeking tranquil ocean breath',
    theme: 'ocean'
  },
  {
    id: 'study-lamp',
    name: 'Study Lamp',
    topic: 'Academic pressure, exam burnout & quiet study companionship',
    theme: 'study'
  },
  {
    id: 'campfire-night',
    name: 'Campfire Night',
    topic: 'Late-night insomnia, loneliness & warm crackling comfort',
    theme: 'campfire'
  },
  {
    id: 'quiet-forest',
    name: 'Quiet Forest',
    topic: 'Deep decompression, gentle presence & sensory calm',
    theme: 'forest'
  }
] as const;

export const COMPANION_PROFILES = {
  mellow: {
    name: 'Mellow the Otter',
    tone: 'Playful, warm, soothing, and grounded.',
    maxWords: 150
  },
  clover: {
    name: 'Clover the Bunny',
    tone: 'Gentle, soft, patient, and deeply empathetic.',
    maxWords: 150
  },
  juno: {
    name: 'Juno the Elephant',
    tone: 'Wise, steady, reassuring, and tranquil.',
    maxWords: 150
  }
} as const;

export const ALLOWED_TOOLS = [
  'start_breathing',
  'open_journal',
  'suggest_room',
  'offer_volunteer'
] as const;

export const VERIFIED_HELPLINES = [
  {
    name: 'Tele-MANAS (Govt of India)',
    number: '14416',
    hours: '24/7 Free & Confidential',
    languages: 'English, Hindi, and 20+ Regional Languages'
  },
  {
    name: 'Vandrevala Foundation',
    number: '+91 9999 666 555',
    hours: '24/7 Free Mental Health Counseling',
    languages: 'English, Hindi, Gujarati, Marathi'
  },
  {
    name: 'KIRAN (Govt Mental Health Helpline)',
    number: '1800-599-0019',
    hours: '24/7 Free Support',
    languages: 'Multiple Languages'
  },
  {
    name: 'National Emergency Response',
    number: '112',
    hours: '24/7 Pan-India Emergency Service',
    languages: 'All'
  }
] as const;
