import React from 'react';
import MellowMascot from './MellowMascot';

/**
 * Universal Mascot Companion Avatar Component
 * Supports all 12 animal companions with consistent cute rounded vector illustrations:
 * 1. otter (Mellow)
 * 2. bunny (Pip)
 * 3. elephant (Ollie)
 * 4. cat (Milo)
 * 5. bear (Barnaby)
 * 6. fox (Rusty)
 * 7. penguin (Pippin)
 * 8. capybara (Cappy)
 * 9. deer (Willow)
 * 10. panda (Bao)
 * 11. whale (Echo)
 * 12. hedgehog (Sprout)
 */
export default function CompanionAvatar({
  companion = 'otter',
  size = 'md',
  className = '',
  state = 'calm',
  animated = false
}) {
  const sizeClass = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
    '2xl': 'w-36 h-36'
  }[size] || 'w-11 h-11';

  // 1. Otter (Mellow) uses MellowMascot component with multi-state support
  if (companion === 'otter') {
    return (
      <MellowMascot
        state={state}
        size={size}
        className={className}
        animated={animated}
      />
    );
  }

  // Common wrapper styling for all vector avatars
  const wrapperClass = `relative inline-flex items-center justify-center select-none ${sizeClass} ${
    animated ? 'animate-float' : ''
  } ${className}`;

  // 2. Bunny (Pip) — Gentle, soft, and shy
  if (companion === 'bunny') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Bunny Ears */}
          <ellipse cx="38" cy="24" rx="7" ry="20" fill="#F8E8E8" transform="rotate(-6 38 24)" />
          <ellipse cx="38" cy="24" rx="4" ry="14" fill="#FCA5A5" transform="rotate(-6 38 24)" />
          <ellipse cx="62" cy="24" rx="7" ry="20" fill="#F8E8E8" transform="rotate(6 62 24)" />
          <ellipse cx="62" cy="24" rx="4" ry="14" fill="#FCA5A5" transform="rotate(6 62 24)" />
          {/* Head & Body */}
          <circle cx="50" cy="58" r="32" fill="#FFFBFB" stroke="#F1DADA" strokeWidth="1" />
          {/* Cheeks */}
          <ellipse cx="35" cy="62" rx="5" ry="3" fill="#FDA4AF" opacity="0.6" />
          <ellipse cx="65" cy="62" rx="5" ry="3" fill="#FDA4AF" opacity="0.6" />
          {/* Eyes */}
          <circle cx="42" cy="54" r="3.5" fill="#473335" />
          <circle cx="41" cy="53" r="1.2" fill="#FFFFFF" />
          <circle cx="58" cy="54" r="3.5" fill="#473335" />
          <circle cx="57" cy="53" r="1.2" fill="#FFFFFF" />
          {/* Nose & Mouth */}
          <path d="M48 60 Q50 58 52 60 Q50 63 48 60 Z" fill="#FB7185" />
          <path d="M47 64 Q50 66 53 64" stroke="#473335" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* Whiskers */}
          <line x1="28" y1="62" x2="18" y2="60" stroke="#E2C4C4" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="28" y1="65" x2="18" y2="66" stroke="#E2C4C4" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="72" y1="62" x2="82" y2="60" stroke="#E2C4C4" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="72" y1="65" x2="82" y2="66" stroke="#E2C4C4" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // 3. Elephant (Ollie) — Wise, calm, supportive
  if (companion === 'elephant') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Ears */}
          <ellipse cx="24" cy="50" rx="16" ry="22" fill="#A0AEC0" />
          <ellipse cx="24" cy="50" rx="10" ry="15" fill="#FED7E2" opacity="0.5" />
          <ellipse cx="76" cy="50" rx="16" ry="22" fill="#A0AEC0" />
          <ellipse cx="76" cy="50" rx="10" ry="15" fill="#FED7E2" opacity="0.5" />
          {/* Head */}
          <circle cx="50" cy="52" r="28" fill="#CBD5E1" />
          {/* Soft Blush */}
          <ellipse cx="36" cy="56" rx="4.5" ry="3" fill="#F472B6" opacity="0.5" />
          <ellipse cx="64" cy="56" rx="4.5" ry="3" fill="#F472B6" opacity="0.5" />
          {/* Eyes */}
          <circle cx="41" cy="46" r="3.2" fill="#334155" />
          <circle cx="40" cy="45" r="1.1" fill="#FFFFFF" />
          <circle cx="59" cy="46" r="3.2" fill="#334155" />
          <circle cx="58" cy="45" r="1.1" fill="#FFFFFF" />
          {/* Curled Trunk */}
          <path d="M47 54 C47 68 53 74 58 74 C62 74 65 70 63 66 C61 62 55 64 54 62" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" fill="none" />
          <ellipse cx="64" cy="62" rx="4" ry="2.5" fill="#86EFAC" transform="rotate(-30 64 62)" />
        </svg>
      </div>
    );
  }

  // 4. Cat (Milo) — Quiet companionship and purrs
  if (companion === 'cat') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Pointy Cat Ears */}
          <polygon points="25,48 35,20 48,36" fill="#F97316" />
          <polygon points="28,45 35,26 44,37" fill="#FED7AA" />
          <polygon points="75,48 65,20 52,36" fill="#F97316" />
          <polygon points="72,45 65,26 56,37" fill="#FED7AA" />
          {/* Head & Cheeks */}
          <circle cx="50" cy="56" r="30" fill="#FDBA74" />
          <ellipse cx="50" cy="62" rx="20" ry="14" fill="#FFF7ED" />
          {/* Eyes (Blissful or alert) */}
          <ellipse cx="38" cy="52" rx="3.5" ry="4" fill="#431407" />
          <circle cx="37" cy="50.5" r="1.3" fill="#FFFFFF" />
          <ellipse cx="62" cy="52" rx="3.5" ry="4" fill="#431407" />
          <circle cx="61" cy="50.5" r="1.3" fill="#FFFFFF" />
          {/* Blush */}
          <ellipse cx="32" cy="60" rx="4" ry="2.5" fill="#F43F5E" opacity="0.5" />
          <ellipse cx="68" cy="60" rx="4" ry="2.5" fill="#F43F5E" opacity="0.5" />
          {/* Nose & Cute Cat W mouth */}
          <polygon points="48,58 52,58 50,61" fill="#FB7185" />
          <path d="M44 63 Q47 66 50 63 Q53 66 56 63" stroke="#431407" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          {/* Whiskers */}
          <line x1="28" y1="58" x2="16" y2="56" stroke="#EA580C" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="27" y1="62" x2="16" y2="63" stroke="#EA580C" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="72" y1="58" x2="84" y2="56" stroke="#EA580C" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="73" y1="62" x2="84" y2="63" stroke="#EA580C" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // 5. Bear (Barnaby) — Warm, protective and comforting
  if (companion === 'bear') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Round Bear Ears */}
          <circle cx="28" cy="32" r="12" fill="#78350F" />
          <circle cx="28" cy="32" r="6" fill="#FDE68A" opacity="0.8" />
          <circle cx="72" cy="32" r="12" fill="#78350F" />
          <circle cx="72" cy="32" r="6" fill="#FDE68A" opacity="0.8" />
          {/* Head */}
          <circle cx="50" cy="56" r="32" fill="#92400E" />
          {/* Caramel Snout */}
          <ellipse cx="50" cy="65" rx="16" ry="12" fill="#FDE68A" />
          {/* Cute Big Nose */}
          <ellipse cx="50" cy="61" rx="6" ry="4" fill="#291508" />
          {/* Mouth */}
          <path d="M47 67 Q50 70 53 67" stroke="#291508" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          {/* Eyes */}
          <circle cx="39" cy="50" r="3.2" fill="#291508" />
          <circle cx="38" cy="49" r="1.1" fill="#FFFFFF" />
          <circle cx="61" cy="50" r="3.2" fill="#291508" />
          <circle cx="60" cy="49" r="1.1" fill="#FFFFFF" />
          {/* Cheeks */}
          <ellipse cx="32" cy="58" rx="4.5" ry="3" fill="#F43F5E" opacity="0.4" />
          <ellipse cx="68" cy="58" rx="4.5" ry="3" fill="#F43F5E" opacity="0.4" />
        </svg>
      </div>
    );
  }

  // 6. Fox (Rusty) — Curious, clever, and encouraging
  if (companion === 'fox') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Tall Fox Ears */}
          <polygon points="22,46 32,16 48,38" fill="#C2410C" />
          <polygon points="26,44 32,22 42,38" fill="#1E293B" />
          <polygon points="78,46 68,16 52,38" fill="#C2410C" />
          <polygon points="74,44 68,22 58,38" fill="#1E293B" />
          {/* Head */}
          <circle cx="50" cy="56" r="30" fill="#EA580C" />
          {/* White Fox Cheek Patches */}
          <path d="M22 60 Q34 68 50 74 Q66 68 78 60 C78 74 65 82 50 82 C35 82 22 74 22 60 Z" fill="#FFFBEB" />
          {/* Dark Little Nose */}
          <circle cx="50" cy="67" r="3.5" fill="#1E293B" />
          {/* Clever Kind Eyes */}
          <ellipse cx="37" cy="52" rx="3.5" ry="3" fill="#1E293B" />
          <circle cx="36" cy="51" r="1.2" fill="#FFFFFF" />
          <ellipse cx="63" cy="52" rx="3.5" ry="3" fill="#1E293B" />
          <circle cx="62" cy="51" r="1.2" fill="#FFFFFF" />
          {/* Cheeks */}
          <ellipse cx="30" cy="59" rx="4" ry="2.5" fill="#FB7185" opacity="0.6" />
          <ellipse cx="70" cy="59" rx="4" ry="2.5" fill="#FB7185" opacity="0.6" />
        </svg>
      </div>
    );
  }

  // 7. Penguin (Pippin) — Friendly, loyal, and reassuring
  if (companion === 'penguin') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Navy Penguin Body */}
          <ellipse cx="50" cy="56" rx="30" ry="32" fill="#1E293B" />
          {/* Soft White Heart-Shaped Face & Belly */}
          <ellipse cx="50" cy="58" rx="22" ry="24" fill="#FFFFFF" />
          {/* Cheerful Beak */}
          <polygon points="44,55 56,55 50,63" fill="#F97316" />
          {/* Cute Warm Eyes */}
          <circle cx="40" cy="48" r="3.5" fill="#0F172A" />
          <circle cx="39" cy="47" r="1.3" fill="#FFFFFF" />
          <circle cx="60" cy="48" r="3.5" fill="#0F172A" />
          <circle cx="59" cy="47" r="1.3" fill="#FFFFFF" />
          {/* Soft Cheeks */}
          <ellipse cx="32" cy="54" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="68" cy="54" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.7" />
          {/* Tiny Flipper Wings */}
          <ellipse cx="18" cy="60" rx="6" ry="14" fill="#1E293B" transform="rotate(15 18 60)" />
          <ellipse cx="82" cy="60" rx="6" ry="14" fill="#1E293B" transform="rotate(-15 82 60)" />
        </svg>
      </div>
    );
  }

  // 8. Capybara (Cappy) — Relaxed, peaceful, and laid-back
  if (companion === 'capybara') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Small Top Ears */}
          <circle cx="32" cy="30" r="7" fill="#78350F" />
          <circle cx="32" cy="30" r="3.5" fill="#FDE68A" opacity="0.6" />
          <circle cx="68" cy="30" r="7" fill="#78350F" />
          <circle cx="68" cy="30" r="3.5" fill="#FDE68A" opacity="0.6" />
          {/* Squared-Round Head */}
          <rect x="24" y="34" width="52" height="46" rx="20" fill="#B45309" />
          <rect x="28" y="52" width="44" height="26" rx="14" fill="#D97706" />
          {/* Zen Peaceful Closed Slit Eyes */}
          <path d="M34 50 L42 50" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M58 50 L66 50" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
          {/* Distinct Capybara Muzzle/Nose */}
          <ellipse cx="46" cy="64" rx="2" ry="3" fill="#451A03" />
          <ellipse cx="54" cy="64" rx="2" ry="3" fill="#451A03" />
          <path d="M47 70 Q50 72 53 70" stroke="#451A03" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          {/* Soft Blush */}
          <ellipse cx="30" cy="58" rx="4" ry="2.5" fill="#F87171" opacity="0.5" />
          <ellipse cx="70" cy="58" rx="4" ry="2.5" fill="#F87171" opacity="0.5" />
          {/* Yuzu fruit resting comfortably on head */}
          <circle cx="50" cy="28" r="9" fill="#FACC15" />
          <ellipse cx="50" cy="20" rx="3.5" ry="2" fill="#4ADE80" />
        </svg>
      </div>
    );
  }

  // 9. Deer (Willow) — Gentle, sensitive, and calm
  if (companion === 'deer') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Velvety Long Deer Ears */}
          <ellipse cx="24" cy="32" rx="8" ry="18" fill="#B45309" transform="rotate(-35 24 32)" />
          <ellipse cx="24" cy="32" rx="4.5" ry="12" fill="#FED7AA" transform="rotate(-35 24 32)" />
          <ellipse cx="76" cy="32" rx="8" ry="18" fill="#B45309" transform="rotate(35 76 32)" />
          <ellipse cx="76" cy="32" rx="4.5" ry="12" fill="#FED7AA" transform="rotate(35 76 32)" />
          {/* Head */}
          <circle cx="50" cy="56" r="28" fill="#D97706" />
          <ellipse cx="50" cy="66" rx="16" ry="11" fill="#FEF3C7" />
          {/* Tiny Fawn Spots */}
          <circle cx="44" cy="40" r="1.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="50" cy="38" r="1.8" fill="#FFFFFF" opacity="0.8" />
          <circle cx="56" cy="40" r="1.5" fill="#FFFFFF" opacity="0.8" />
          {/* Big Kind Gentle Eyes with eyelashes */}
          <circle cx="39" cy="50" r="4.2" fill="#291508" />
          <circle cx="38" cy="48.5" r="1.5" fill="#FFFFFF" />
          <circle cx="61" cy="50" r="4.2" fill="#291508" />
          <circle cx="60" cy="48.5" r="1.5" fill="#FFFFFF" />
          {/* Nose */}
          <ellipse cx="50" cy="63" rx="3.5" ry="2.5" fill="#291508" />
          {/* Cheeks */}
          <ellipse cx="32" cy="58" rx="4.5" ry="3" fill="#FDA4AF" opacity="0.6" />
          <ellipse cx="68" cy="58" rx="4.5" ry="3" fill="#FDA4AF" opacity="0.6" />
        </svg>
      </div>
    );
  }

  // 10. Panda (Bao) — Soft, comforting and friendly
  if (companion === 'panda') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Black Round Ears */}
          <circle cx="26" cy="30" r="11" fill="#1E293B" />
          <circle cx="74" cy="30" r="11" fill="#1E293B" />
          {/* Soft White Head */}
          <circle cx="50" cy="56" r="32" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          {/* Characteristic Panda Dark Eye Patches */}
          <ellipse cx="38" cy="50" rx="8" ry="7" fill="#1E293B" transform="rotate(-12 38 50)" />
          <circle cx="38" cy="50" r="3" fill="#FFFFFF" />
          <circle cx="38" cy="50" r="1.8" fill="#0F172A" />
          <ellipse cx="62" cy="50" rx="8" ry="7" fill="#1E293B" transform="rotate(12 62 50)" />
          <circle cx="62" cy="50" r="3" fill="#FFFFFF" />
          <circle cx="62" cy="50" r="1.8" fill="#0F172A" />
          {/* Cute Nose & Mouth */}
          <ellipse cx="50" cy="62" rx="4" ry="2.8" fill="#1E293B" />
          <path d="M47 67 Q50 69 53 67" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          {/* Blush */}
          <ellipse cx="28" cy="60" rx="4.5" ry="3" fill="#FDA4AF" opacity="0.5" />
          <ellipse cx="72" cy="60" rx="4.5" ry="3" fill="#FDA4AF" opacity="0.5" />
          {/* Tiny Bamboo Sprout in mouth */}
          <path d="M54 66 C62 66 66 60 70 58" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <ellipse cx="68" cy="58" rx="4" ry="2" fill="#4ADE80" transform="rotate(-20 68 58)" />
        </svg>
      </div>
    );
  }

  // 11. Whale (Echo) — Peaceful, soothing, and emotionally gentle
  if (companion === 'whale') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Soft Water Spout on top */}
          <path d="M50 24 C50 16 44 14 42 16" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M50 24 C50 14 56 12 58 15" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Whale Body */}
          <ellipse cx="48" cy="56" rx="34" ry="24" fill="#38BDF8" />
          {/* Whale Tail */}
          <path d="M78 54 Q88 46 94 48 Q88 56 94 64 Q88 62 78 58 Z" fill="#0284C7" />
          {/* White Underbelly */}
          <path d="M22 62 C30 74 66 74 76 60 C66 70 30 70 22 62 Z" fill="#F0F9FF" />
          {/* Cheerful Peaceful Eyes */}
          <circle cx="34" cy="52" r="3.2" fill="#0C4A6E" />
          <circle cx="33" cy="51" r="1.1" fill="#FFFFFF" />
          {/* Gentle Smile */}
          <path d="M30 58 Q36 63 42 58" stroke="#0C4A6E" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Blush */}
          <ellipse cx="26" cy="56" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.7" />
          {/* Little Flipper */}
          <ellipse cx="48" cy="62" rx="7" ry="4" fill="#0284C7" transform="rotate(25 48 62)" />
        </svg>
      </div>
    );
  }

  // 12. Hedgehog (Sprout) — Shy, protective, but caring
  if (companion === 'hedgehog') {
    return (
      <div className={wrapperClass}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Hedgehog Soft Quills Silhouette */}
          <circle cx="48" cy="52" r="32" fill="#854D0E" />
          {/* Cute Spike points around */}
          <polygon points="18,35 12,30 22,42" fill="#713F12" />
          <polygon points="26,20 22,12 32,26" fill="#713F12" />
          <polygon points="46,18 46,10 52,22" fill="#713F12" />
          <polygon points="68,22 74,14 70,28" fill="#713F12" />
          <polygon points="82,36 90,32 80,44" fill="#713F12" />
          {/* Cream Face Snout on front */}
          <ellipse cx="50" cy="58" rx="22" ry="20" fill="#FEF3C7" />
          {/* Tiny Round Ears */}
          <circle cx="32" cy="46" r="5" fill="#CA8A04" />
          <circle cx="32" cy="46" r="2.5" fill="#FDE047" />
          <circle cx="68" cy="46" r="5" fill="#CA8A04" />
          <circle cx="68" cy="46" r="2.5" fill="#FDE047" />
          {/* Shiny Black Nose */}
          <circle cx="50" cy="65" r="3.2" fill="#1C1917" />
          {/* Shiny Kind Eyes */}
          <circle cx="41" cy="54" r="3" fill="#1C1917" />
          <circle cx="40" cy="53" r="1" fill="#FFFFFF" />
          <circle cx="59" cy="54" r="3" fill="#1C1917" />
          <circle cx="58" cy="53" r="1" fill="#FFFFFF" />
          {/* Rosy Cheeks */}
          <ellipse cx="34" cy="60" rx="4" ry="2.5" fill="#F43F5E" opacity="0.6" />
          <ellipse cx="66" cy="60" rx="4" ry="2.5" fill="#F43F5E" opacity="0.6" />
          {/* Tiny green leaf sprout on head */}
          <path d="M50 36 Q52 28 58 30" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="58" cy="30" rx="3.5" ry="2" fill="#4ADE80" transform="rotate(-30 58 30)" />
        </svg>
      </div>
    );
  }

  // Fallback to Otter
  return <MellowMascot state={state} size={size} className={className} animated={animated} />;
}
