// Mock Data & Seed Data for Mind Safe Speak Free

export const COMPANIONS = [
  {
    id: 'otter',
    name: 'Mellow',
    species: 'Otter',
    tagline: 'Warm, playful, and loves floating through life’s currents.',
    description: 'Mellow floats with ease and reminds you that feelings, like waves, come and go. Always ready to listen with warm curiosity.',
    primaryColor: '#B57C48',
    bgColor: 'bg-amber-50 dark:bg-amber-950/40',
    borderColor: 'border-amber-200 dark:border-amber-800/60',
    accentColor: 'text-amber-800 dark:text-amber-200',
    badgeBg: 'bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200',
    traits: ['Playful warmth', 'Good listener', 'Calming presence']
  },
  {
    id: 'bunny',
    name: 'Pip',
    species: 'Bunny',
    tagline: 'Gentle, soft, and shy with a sanctuary of quiet comfort.',
    description: 'Pip sits softly beside you when the world feels too loud. No pressure to talk—just steady, gentle company in cozy silence.',
    primaryColor: '#E6A8A8',
    bgColor: 'bg-rose-50 dark:bg-rose-950/40',
    borderColor: 'border-rose-200 dark:border-rose-800/60',
    accentColor: 'text-rose-800 dark:text-rose-200',
    badgeBg: 'bg-rose-100 text-rose-900 dark:bg-rose-900/60 dark:text-rose-200',
    traits: ['Deep empathy', 'Quiet comfort', 'Zero judgment']
  },
  {
    id: 'elephant',
    name: 'Ollie',
    species: 'Elephant',
    tagline: 'Wise, calm, and has space for your heaviest thoughts.',
    description: 'Ollie stands firm like a gentle mountain. When stress or worry feels too heavy to carry alone, Ollie helps you set it down.',
    primaryColor: '#8E9DAE',
    bgColor: 'bg-slate-50 dark:bg-slate-900/50',
    borderColor: 'border-slate-200 dark:border-slate-700/60',
    accentColor: 'text-slate-800 dark:text-slate-200',
    badgeBg: 'bg-slate-100 text-slate-800 dark:bg-slate-800/60 dark:text-slate-200',
    traits: ['Grounding anchor', 'Patient strength', 'Safe shelter']
  },
  {
    id: 'cat',
    name: 'Milo',
    species: 'Cat',
    tagline: 'Quiet companionship, gentle independence, and purring warmth.',
    description: 'Milo curls up beside you without demanding anything. Offers comfortable companionship that gives you space to simply be yourself.',
    primaryColor: '#E29578',
    bgColor: 'bg-orange-50 dark:bg-orange-950/40',
    borderColor: 'border-orange-200 dark:border-orange-800/60',
    accentColor: 'text-orange-800 dark:text-orange-200',
    badgeBg: 'bg-orange-100 text-orange-900 dark:bg-orange-900/60 dark:text-orange-200',
    traits: ['Quiet presence', 'Soft purrs', 'Respects boundaries']
  },
  {
    id: 'bear',
    name: 'Barnaby',
    species: 'Bear',
    tagline: 'Warm, protective, and a big comforting hug when days hurt.',
    description: 'Barnaby is a gentle giant who wraps you in emotional safety. Reminds you that hibernation and taking long rests are sacred parts of healing.',
    primaryColor: '#9C6644',
    bgColor: 'bg-stone-50 dark:bg-stone-900/50',
    borderColor: 'border-stone-200 dark:border-stone-700/60',
    accentColor: 'text-stone-800 dark:text-stone-200',
    badgeBg: 'bg-stone-200 text-stone-900 dark:bg-stone-800 dark:text-stone-200',
    traits: ['Cozy hugs', 'Protective shelter', 'Rest advocate']
  },
  {
    id: 'fox',
    name: 'Rusty',
    species: 'Fox',
    tagline: 'Curious, clever, and full of gentle encouragement.',
    description: 'Rusty helps you find clever, compassionate ways around anxious dead ends. Brings a spark of warmth and thoughtful perspective.',
    primaryColor: '#E07A5F',
    bgColor: 'bg-red-50 dark:bg-red-950/40',
    borderColor: 'border-red-200 dark:border-red-800/60',
    accentColor: 'text-red-800 dark:text-red-200',
    badgeBg: 'bg-red-100 text-red-900 dark:bg-red-900/60 dark:text-red-200',
    traits: ['Kind insight', 'Encouraging spark', 'Gentle curiosity']
  },
  {
    id: 'penguin',
    name: 'Pippin',
    species: 'Penguin',
    tagline: 'Friendly, reassuring, and always loyal through the coldest days.',
    description: 'Pippin waddles faithfully through emotional blizzards by your side. Reminds you that small clumsy steps still move you forward.',
    primaryColor: '#3D5A80',
    bgColor: 'bg-sky-50 dark:bg-sky-950/40',
    borderColor: 'border-sky-200 dark:border-sky-800/60',
    accentColor: 'text-sky-800 dark:text-sky-200',
    badgeBg: 'bg-sky-100 text-sky-900 dark:bg-sky-900/60 dark:text-sky-200',
    traits: ['Loyal ally', 'Warm huddles', 'Step-by-step hope']
  },
  {
    id: 'capybara',
    name: 'Cappy',
    species: 'Capybara',
    tagline: 'Relaxed, peaceful, and the ultimate master of staying unbothered.',
    description: 'Cappy floats in warm hot springs with a yuzu fruit balanced on top. Nothing rattles Cappy, and this serene tranquility naturally rubs off on you.',
    primaryColor: '#C49A6C',
    bgColor: 'bg-yellow-50 dark:bg-yellow-950/40',
    borderColor: 'border-yellow-200 dark:border-yellow-800/60',
    accentColor: 'text-yellow-800 dark:text-yellow-200',
    badgeBg: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-900/60 dark:text-yellow-200',
    traits: ['Unbothered chill', 'Zen serenity', 'Instant peace']
  },
  {
    id: 'deer',
    name: 'Willow',
    species: 'Deer',
    tagline: 'Gentle, sensitive, and profoundly calm in tranquil clearings.',
    description: 'Willow understands high sensitivity and tender hearts. Steps softly through forest mist, honoring your soft feelings as your greatest superpower.',
    primaryColor: '#BC8A5F',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
    borderColor: 'border-emerald-200 dark:border-emerald-800/60',
    accentColor: 'text-emerald-800 dark:text-emerald-200',
    badgeBg: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200',
    traits: ['Tender heart', 'Quiet grace', 'Sensory softness']
  },
  {
    id: 'panda',
    name: 'Bao',
    species: 'Panda',
    tagline: 'Soft, comforting, and a reminder to slow down and chew bamboo.',
    description: 'Bao is round, cuddly, and refuses to rush through life. Reminds you that your worth is never tied to endless hustle or hurry.',
    primaryColor: '#4A4E69',
    bgColor: 'bg-teal-50 dark:bg-teal-950/40',
    borderColor: 'border-teal-200 dark:border-teal-800/60',
    accentColor: 'text-teal-800 dark:text-teal-200',
    badgeBg: 'bg-teal-100 text-teal-900 dark:bg-teal-900/60 dark:text-teal-200',
    traits: ['Slow living', 'Gentle humor', 'Soft cuddles']
  },
  {
    id: 'whale',
    name: 'Echo',
    species: 'Whale',
    tagline: 'Peaceful, soothing, and emotionally gentle as the deep sea.',
    description: 'Echo hums calming melodies across vast emotional oceans. Teaches you to swim smoothly through deep waters without drowning in them.',
    primaryColor: '#5390D9',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/40',
    borderColor: 'border-indigo-200 dark:border-indigo-800/60',
    accentColor: 'text-indigo-800 dark:text-indigo-200',
    badgeBg: 'bg-indigo-100 text-indigo-900 dark:bg-indigo-900/60 dark:text-indigo-200',
    traits: ['Deep peace', 'Oceanic calm', 'Melodic comfort']
  },
  {
    id: 'hedgehog',
    name: 'Sprout',
    species: 'Hedgehog',
    tagline: 'Shy and protective, but unfolds with tender love for trusted peers.',
    description: 'Sprout rolls into a soft prickly ball when frightened, but gently uncurls tiny pink paws when feeling safe. Honors your defense mechanisms.',
    primaryColor: '#A37081',
    bgColor: 'bg-pink-50 dark:bg-pink-950/40',
    borderColor: 'border-pink-200 dark:border-pink-800/60',
    accentColor: 'text-pink-800 dark:text-pink-200',
    badgeBg: 'bg-pink-100 text-pink-900 dark:bg-pink-900/60 dark:text-pink-200',
    traits: ['Gentle boundaries', 'Safe uncurling', 'Shy devotion']
  }
];

export const ALIAS_PREFIXES = [
  'Quiet', 'Soft', 'Gentle', 'Blue', 'Calm', 'Warm', 'Misty',
  'Peaceful', 'Golden', 'Silver', 'Amber', 'Willow', 'Cedar',
  'Mossy', 'Cozy', 'Sunny', 'Silent', 'Starlit', 'Velvet', 'Dappled'
];

export const ALIAS_NOUNS = [
  'River', 'Cloud', 'Owl', 'Fern', 'Pebble', 'Breeze', 'Sparrow',
  'Pine', 'Meadow', 'Harbor', 'Leaf', 'Brook', 'Creek', 'Moon',
  'Petal', 'Glen', 'Robin', 'Birch', 'Stone', 'Dew'
];

export const generateAnonymousAlias = () => {
  const prefix = ALIAS_PREFIXES[Math.floor(Math.random() * ALIAS_PREFIXES.length)];
  const noun = ALIAS_NOUNS[Math.floor(Math.random() * ALIAS_NOUNS.length)];
  const num = Math.floor(Math.random() * 89) + 10;
  return `${prefix}${noun}${num}`;
};

export const INITIAL_ROOMS = [
  {
    id: 'calm-waves',
    title: 'Calm Waves',
    subtitle: 'Ocean Sanctuary',
    description: 'For racing thoughts and worry.',
    detailedTopic: 'A steady tidal space to breathe, release overthinking, and watch anxious thoughts float out to sea.',
    theme: 'ocean',
    cardBg: 'from-sky-100 via-cyan-50 to-blue-100',
    cardBorder: 'border-sky-200 hover:border-sky-400',
    badgeBg: 'bg-sky-50 text-sky-800 border-sky-200',
    accentBg: 'bg-sky-500',
    accentText: 'text-sky-700',
    activeParticipants: 28,
    ambientNote: 'Listening to slow distant waves rolling against smooth pebbles.'
  },
  {
    id: 'study-lamp',
    title: 'Study Lamp',
    subtitle: 'Cozy Night Study',
    description: 'For exams, deadlines and academic pressure.',
    detailedTopic: 'When college assignments pile up and imposter syndrome whispers. Soft desk light, warm tea, no competition.',
    theme: 'study',
    cardBg: 'from-amber-100 via-orange-50 to-yellow-100',
    cardBorder: 'border-amber-200 hover:border-amber-400',
    badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
    accentBg: 'bg-amber-500',
    accentText: 'text-amber-700',
    activeParticipants: 45,
    ambientNote: 'Soft warm glow of a desk lamp, quiet rain outside the window.'
  },
  {
    id: 'campfire-night',
    title: 'Campfire Night',
    subtitle: 'Starlit Circle',
    description: 'For feeling alone or disconnected.',
    detailedTopic: 'Sit by the warm embers under a wide starry sky. You don’t have to perform here; just being present is enough.',
    theme: 'campfire',
    cardBg: 'from-slate-900 via-indigo-950 to-slate-900',
    cardBorder: 'border-indigo-800 hover:border-indigo-500',
    badgeBg: 'bg-indigo-900/80 text-indigo-200 border-indigo-700',
    accentBg: 'bg-amber-400',
    accentText: 'text-amber-300',
    activeParticipants: 33,
    darkCard: true,
    ambientNote: 'Gentle crackle of firewood and a velvet night sky full of constellations.'
  },
  {
    id: 'quiet-forest',
    title: 'Quiet Forest',
    subtitle: 'Green Woodland Rest',
    description: 'For when you are completely drained.',
    detailedTopic: 'Step off the treadmill. Rest your tired mind beneath sheltering pine boughs and cool emerald moss.',
    theme: 'forest',
    cardBg: 'from-emerald-100 via-teal-50 to-green-100',
    cardBorder: 'border-emerald-200 hover:border-emerald-400',
    badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    accentBg: 'bg-emerald-600',
    accentText: 'text-emerald-700',
    activeParticipants: 22,
    ambientNote: 'Gentle rustle of pine needles and soft dappled morning light.'
  }
];

export const INITIAL_ROOM_MESSAGES = {
  'calm-waves': [
    {
      id: 'cw-1',
      sender: 'GentleOwl08',
      companion: 'otter',
      text: 'My mind has been racing non-stop about presentation day tomorrow. Can barely keep my heart from pounding.',
      timestamp: '8:12 PM',
      isMe: false,
      likes: 4
    },
    {
      id: 'cw-2',
      sender: 'CalmPebble36',
      companion: 'elephant',
      text: 'Take a slow breath with me GentleOwl. Remember that you only have to deliver one sentence at a time. The room is with you, not against you.',
      timestamp: '8:14 PM',
      isMe: false,
      likes: 6
    },
    {
      id: 'cw-3',
      sender: 'BlueFern21',
      companion: 'bunny',
      text: 'I used to get physical nausea before seminar talks. Drinking small sips of warm water and looking at the back wall helped trick my nervous system.',
      timestamp: '8:18 PM',
      isMe: false,
      likes: 5
    },
    {
      id: 'cw-4',
      sender: 'SoftCloud17',
      companion: 'otter',
      text: 'Whatever happens tomorrow, your worth as a human is not graded on a slide deck. Sending you warm quiet ocean vibes tonight 🌊',
      timestamp: '8:21 PM',
      isMe: false,
      likes: 8
    }
  ],
  'study-lamp': [
    {
      id: 'sl-1',
      sender: 'SilverMeadow12',
      companion: 'bunny',
      text: '3rd year engineering finals are breaking me. I’ve been studying for 9 hours straight and feel like nothing is sticking in my brain.',
      timestamp: '7:45 PM',
      isMe: false,
      likes: 7
    },
    {
      id: 'sl-2',
      sender: 'WarmHarbor94',
      companion: 'elephant',
      text: 'When your brain is saturated, pushing through just burns fuel with zero retention. Please step away for 20 minutes. Eat something, wash your face, stretch.',
      timestamp: '7:48 PM',
      isMe: false,
      likes: 9
    },
    {
      id: 'sl-3',
      sender: 'QuietRiver42',
      companion: 'otter',
      text: 'Sitting here with a mug of chamomile tea. Remember you do not need 100% to survive. Just do what you can today without tearing yourself apart.',
      timestamp: '7:55 PM',
      isMe: false,
      likes: 6
    },
    {
      id: 'sl-4',
      sender: 'MossyBirch55',
      companion: 'otter',
      text: 'Also remember: professors grade on curves, but your mental health doesn’t have a curve. Please get at least 6 hours of sleep tonight 🙏',
      timestamp: '8:02 PM',
      isMe: false,
      likes: 11
    }
  ],
  'campfire-night': [
    {
      id: 'cn-1',
      sender: 'MistyBrook63',
      companion: 'elephant',
      text: 'It’s Friday night on campus and everyone in my hostel seems to have their tight-knit circles and weekend plans. Sitting in my room feeling so invisible.',
      timestamp: '9:15 PM',
      isMe: false,
      likes: 12
    },
    {
      id: 'cn-2',
      sender: 'StarlitGlen39',
      companion: 'bunny',
      text: 'You are not alone, MistyBrook. A lot of us are sitting by this virtual campfire feeling the exact same quiet ache. Social media makes it look like everyone is thriving, but it is often just curated noise.',
      timestamp: '9:19 PM',
      isMe: false,
      likes: 14
    },
    {
      id: 'cn-3',
      sender: 'AmberStone84',
      companion: 'otter',
      text: 'Pull up a virtual log by the fire! What’s your favorite comfort movie or song? Mine is Spirited Away.',
      timestamp: '9:24 PM',
      isMe: false,
      likes: 8
    },
    {
      id: 'cn-4',
      sender: 'MistyBrook63',
      companion: 'elephant',
      text: 'Honestly just reading these replies made my chest loosen a bit. Thank you for this space everyone.',
      timestamp: '9:28 PM',
      isMe: false,
      likes: 10
    }
  ],
  'quiet-forest': [
    {
      id: 'qf-1',
      sender: 'CedarDew27',
      companion: 'otter',
      text: 'Not sad, not even anxious... just completely empty and numb. Social battery is at 0%.',
      timestamp: '6:30 PM',
      isMe: false,
      likes: 9
    },
    {
      id: 'qf-2',
      sender: 'SoftPebble78',
      companion: 'elephant',
      text: 'That is emotional exhaustion speaking. When trees shed leaves in winter, they don’t apologize for resting. You’re allowed to just lie down and exist.',
      timestamp: '6:35 PM',
      isMe: false,
      likes: 15
    },
    {
      id: 'qf-3',
      sender: 'VelvetLeaf09',
      companion: 'bunny',
      text: 'No talking required here. Just rest under the pines. Drink a sip of water, close your eyes, and let the silence recharge you.',
      timestamp: '6:41 PM',
      isMe: false,
      likes: 10
    }
  ]
};

export const GUIDED_JOURNAL_PROMPTS = [
  'What has been weighing on me today?',
  'What is one thing I wish someone understood?',
  'What made me feel safe today?',
  'What is something I am proud of?',
  'What do I need right now in this exact moment?',
  'What thought can I gently let go of before sleeping?'
];

export const INITIAL_JOURNAL_ENTRIES = [
  {
    id: 'entry-1',
    title: 'Letting go of perfectionism in lab',
    mood: 'okay',
    promptUsed: 'What is something I am proud of?',
    content: 'Today our group lab experiment went completely off track, and for once I didn\'t spiral blaming myself. I took a deep breath, laughed a bit with my lab partner, and we wrote down our honest observations. It felt freeing to realize that learning includes messy attempts.',
    createdAt: 'Yesterday, 9:30 PM',
    updatedAt: 'Yesterday, 9:30 PM'
  },
  {
    id: 'entry-2',
    title: 'Rainy evening thoughts',
    mood: 'calm',
    promptUsed: 'What made me feel safe today?',
    content: 'The sound of rain hitting the hostel library window. Having a hot cup of ginger tea and no urgent calls for an hour. It\'s the small pockets of quiet that hold everything together.',
    createdAt: '3 days ago, 6:15 PM',
    updatedAt: '3 days ago, 6:15 PM'
  }
];

export const MOOD_OPTIONS = [
  { id: 'calm', label: 'Calm', emoji: '🌿', color: 'bg-emerald-100 text-emerald-800 border-emerald-300', icon: 'Smile' },
  { id: 'okay', label: 'Okay', emoji: '⛅', color: 'bg-sky-100 text-sky-800 border-sky-300', icon: 'Meh' },
  { id: 'low', label: 'Low', emoji: '🌧️', color: 'bg-amber-100 text-amber-800 border-amber-300', icon: 'Frown' },
  { id: 'overwhelmed', label: 'Overwhelmed', emoji: '🌊', color: 'bg-rose-100 text-rose-800 border-rose-300', icon: 'AlertCircle' }
];

export const MOOD_RESPONSES = {
  calm: 'It is wonderful to hear you are feeling a sense of calm. Take a moment to savor this gentle breath.',
  okay: 'Being "okay" is completely valid and enough. You don\'t need to be at peak productivity or euphoria.',
  low: 'I hear you. Some days feel heavy, gray, or difficult to explain. Thank you for showing up for yourself right now.',
  overwhelmed: 'Everything feels like it\'s happening all at once right now. Let us slow down. Just one breath, right here.'
};

export const AI_SUGGESTED_STARTERS = [
  "I don't know what I am feeling.",
  "I am feeling overwhelmed with college work.",
  "I need someone to listen without judging me.",
  "Can we try a breathing exercise together?",
  "I had a really difficult day today."
];

// Crisis Keywords for Fixed-Rule Safety Detection Engine
export const CRISIS_KEYWORDS = [
  'kill myself', 'suicide', 'end my life', 'want to die', 'don\'t want to live',
  'hurt myself', 'self harm', 'cutting myself', 'take my own life',
  'overdose', 'better off dead', 'no reason to live', 'end it all', 'hang myself'
];

export const HELPLINES_INDIA = [
  {
    name: 'Tele-MANAS (Govt of India)',
    number: '14416',
    altNumber: '1800-891-4416',
    hours: '24/7 • Free • Multi-lingual',
    description: 'National tele-mental health programme by Ministry of Health and Family Welfare, providing free 24/7 mental health counselling across India in multiple languages.'
  },
  {
    name: 'KIRAN (Govt Helpline)',
    number: '1800-599-0019',
    hours: '24/7 • Toll-Free • 13 Languages',
    description: 'National helpline by Ministry of Social Justice & Empowerment offering mental health rehabilitation and early screening.'
  },
  {
    name: 'Vandrevala Foundation',
    number: '9999 666 555',
    hours: '24/7 • Free • WhatsApp & Call',
    description: 'Free, professional psychological counselling and crisis intervention for distress, depression, and anxiety.'
  },
  {
    name: 'NIMHANS Center for Well Being',
    number: '080-46110007',
    hours: '24/7 National Psychosocial Support',
    description: 'National Institute of Mental Health and Neurosciences crisis and psychosocial support helpline.'
  },
  {
    name: 'National Emergency Number',
    number: '112',
    hours: '24/7 • Immediate Emergency Response',
    description: 'For immediate life-threatening physical danger, police, ambulance, and disaster rescue across India.'
  }
];

export const WELLNESS_RESOURCES = [
  {
    id: 'res-1',
    category: 'Academic stress',
    title: 'Untangling Imposter Syndrome in College',
    readTime: '4 min read',
    summary: 'Why comparing your behind-the-scenes with everyone else’s highlight reel triggers chronic self-doubt, and 3 cognitive shifts to reclaim your confidence.',
    actionableTip: 'Notice the phrase "I don\'t belong here" and rephrase it as "I am still learning here, exactly like everyone else."'
  },
  {
    id: 'res-2',
    category: 'Anxiety and grounding',
    title: 'The Box Breathing Technique for Panic & Heart Spikes',
    readTime: '3 min read',
    summary: 'How resetting the vagus nerve through equal 4-second counts interrupts the fight-or-flight cascade during exam panic or social dread.',
    actionableTip: 'Try 4 cycles of: Inhale 4s, Hold 4s, Exhale 4s, Hold 4s before stepping into an exam room.'
  },
  {
    id: 'res-3',
    category: 'Loneliness',
    title: 'Navigating Hostel & Campus Isolation',
    readTime: '5 min read',
    summary: 'The paradox of being surrounded by thousands of students while feeling completely invisible, and gentle low-stakes ways to build genuine human bridges.',
    actionableTip: 'Start small: exchanging a warm "Good morning" with your canteen staff or library desk worker provides micro-connections that lower cortisol.'
  },
  {
    id: 'res-4',
    category: 'Sleep and rest',
    title: 'The Sleep Sanctuary: Shutting Down College Brain',
    readTime: '4 min read',
    summary: 'Screen curfew, blue light filtering, and how to prevent the late-night overthinking vortex when your head hits the pillow.',
    actionableTip: 'Keep a "Brain Dump" notepad by your pillow. Write every stray worry down so your brain knows it is stored safely for tomorrow.'
  },
  {
    id: 'res-5',
    category: 'Seeking professional support',
    title: 'What Actually Happens in Your First Campus Counseling Session?',
    readTime: '5 min read',
    summary: 'Demystifying the college counseling center: confidentiality limits, what questions they ask, and why asking for support is strength, not weakness.',
    actionableTip: 'You don\'t need a polished crisis story to visit a counselor; simply saying "I feel overwhelmed and want to talk" is more than enough.'
  },
  {
    id: 'res-6',
    category: 'Emotional wellbeing',
    title: 'The Difference Between Burnout and Laziness',
    readTime: '4 min read',
    summary: 'Laziness is a choice to not do something you have energy for. Burnout is the nervous system running on zero charge. Learn to recognize the difference with self-compassion.',
    actionableTip: 'Rest before you are forced to stop. A 15-minute quiet pause prevents days of complete collapse.'
  }
];

export const COMMUNITY_GUIDELINES = [
  {
    title: 'Anonymity is Sacred',
    description: 'Never reveal your real name, phone number, college roll number, or social media handles. Never ask or pressure anyone else to share identifying details.'
  },
  {
    title: 'Zero Judgment, Pure Empathy',
    description: 'Students join with different struggles. Treat everyone with dignity, warmth, and gentleness. Disagreeing with compassion is welcome; hostility is not.'
  },
  {
    title: 'Peer Support, Not Therapy',
    description: 'Mind Safe Speak Free is a warm space for peer solidarity. We are fellow students, not licensed psychiatrists or clinical therapists. Never prescribe medication or offer clinical diagnoses.'
  },
  {
    title: 'Safety First',
    description: 'If you or someone in the community is in immediate danger or expressing self-harm intentions, prioritize safety. Use the Emergency Support tab and encourage connecting with verified helplines.'
  },
  {
    title: 'Report with Care',
    description: 'Use the report button on any message that violates guidelines, harasses peers, or spreads harmful material. Simulated moderation reviews are taken seriously in our prototype.'
  }
];

export const GROUNDING_STEPS = [
  {
    step: 5,
    title: '5 Things You Can SEE',
    prompt: 'Look around your room or space. Find 5 distinct things you can see right now.',
    examples: ['A shadow on the wall', 'A mug on the desk', 'The corner of a book', 'A tree branch', 'Your own fingers'],
    icon: 'Eye'
  },
  {
    step: 4,
    title: '4 Things You Can FEEL',
    prompt: 'Notice your physical body. Find 4 physical sensations you can touch or feel.',
    examples: ['The texture of your blanket', 'Your feet flat on the floor', 'The fabric of your shirt', 'The cool air on your skin'],
    icon: 'Hand'
  },
  {
    step: 3,
    title: '3 Things You Can HEAR',
    prompt: 'Listen closely to the ambient space. Identify 3 distinct sounds around you.',
    examples: ['Distant traffic or rain', 'The hum of a ceiling fan', 'Your own steady breathing'],
    icon: 'Ear'
  },
  {
    step: 2,
    title: '2 Things You Can SMELL',
    prompt: 'Breathe gently through your nose. Notice 2 aromas or scents in the air.',
    examples: ['Fresh air or rain outside', 'Scent of paper, soap, or coffee'],
    icon: 'Flower'
  },
  {
    step: 1,
    title: '1 Thing You Can TASTE',
    prompt: 'Notice any taste inside your mouth, or take a sip of cool clean water.',
    examples: ['A sip of cool water', 'The lingering taste of tea or mint'],
    icon: 'Heart'
  }
];
