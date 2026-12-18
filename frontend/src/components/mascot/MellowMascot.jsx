import React from 'react';

/**
 * Mellow the Otter Mascot
 * States: 'happy' | 'listening' | 'calm' | 'caring' | 'breathing' | 'crisis'
 * Size options: 'sm' (32px), 'md' (48px), 'lg' (80px), 'xl' (140px), '2xl' (200px)
 */
export default function MellowMascot({
  state = 'calm',
  size = 'md',
  className = '',
  animated = true
}) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
    xl: 'w-36 h-36',
    '2xl': 'w-52 h-52'
  };

  const isAnimated = animated && state !== 'crisis';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeMap[size] || 'w-16 h-16'} ${
        isAnimated && state !== 'breathing' ? 'animate-float' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        {/* Soft Ambient Glow for certain states */}
        {state === 'caring' && (
          <circle cx="60" cy="60" r="54" fill="#FED7AA" opacity="0.3" className="animate-pulse" />
        )}
        {state === 'calm' && (
          <circle cx="60" cy="60" r="52" fill="#E0F2FE" opacity="0.3" />
        )}

        {/* Ears */}
        {/* Left Ear */}
        <circle cx="34" cy="38" r="12" fill="#8F5C30" />
        <circle cx="34" cy="38" r="7" fill="#FCECD2" />

        {/* Right Ear */}
        <circle cx="86" cy="38" r="12" fill="#8F5C30" />
        <circle cx="86" cy="38" r="7" fill="#FCECD2" />

        {/* Otter Body & Head (Rounded Warm Shape) */}
        <ellipse cx="60" cy="68" rx="42" ry="40" fill="#B57C48" />
        <ellipse cx="60" cy="80" rx="32" ry="28" fill="#D09A64" opacity="0.85" />

        {/* Cream Face Patch & Muzzle */}
        <ellipse cx="60" cy="64" rx="30" ry="22" fill="#FDF3E7" />
        <ellipse cx="60" cy="74" rx="20" ry="14" fill="#FCECD2" />

        {/* Soft Blush Cheeks */}
        <ellipse cx="38" cy="70" rx="7" ry="4.5" fill="#FFA5A5" opacity="0.65" />
        <ellipse cx="82" cy="70" rx="7" ry="4.5" fill="#FFA5A5" opacity="0.65" />

        {/* Cute Triangular/Rounded Nose */}
        <path
          d="M55 64 Q60 61 65 64 Q66 68 60 70 Q54 68 55 64 Z"
          fill="#3B2317"
        />

        {/* Facial Expressions depending on State */}
        {state === 'happy' && (
          <>
            {/* Cheerful curved open eyes */}
            <path d="M42 54 Q48 47 54 54" stroke="#2D1B13" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M66 54 Q72 47 78 54" stroke="#2D1B13" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Smile with open tongue */}
            <path d="M54 71 Q60 77 66 71" stroke="#3B2317" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M57 73 Q60 78 63 73 Z" fill="#FF8A8A" />
            {/* Sparkles */}
            <circle cx="28" cy="46" r="2.5" fill="#F59E0B" className="animate-ping" opacity="0.75" />
            <circle cx="92" cy="48" r="2" fill="#F59E0B" />
          </>
        )}

        {state === 'listening' && (
          <>
            {/* Attentive wide round eyes with catchlights */}
            <circle cx="48" cy="53" r="5" fill="#2D1B13" />
            <circle cx="46.5" cy="51.5" r="1.8" fill="#FFFFFF" />
            <circle cx="72" cy="53" r="5" fill="#2D1B13" />
            <circle cx="70.5" cy="51.5" r="1.8" fill="#FFFFFF" />
            {/* Attentive soft smile */}
            <path d="M56 71 Q60 74 64 71" stroke="#3B2317" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Curious little eyebrow tilt */}
            <path d="M45 46 Q49 44 53 46" stroke="#8F5C30" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M67 44 Q72 43 76 46" stroke="#8F5C30" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        )}

        {state === 'calm' && (
          <>
            {/* Peaceful closed curved eyes */}
            <path d="M43 54 Q48 58 53 54" stroke="#2D1B13" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M67 54 Q72 58 77 54" stroke="#2D1B13" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Gentle serene smile */}
            <path d="M55 71 Q60 74 65 71" stroke="#3B2317" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        )}

        {state === 'caring' && (
          <>
            {/* Warm loving eyes */}
            <circle cx="48" cy="53" r="4.5" fill="#2D1B13" />
            <circle cx="46.5" cy="51.5" r="1.5" fill="#FFFFFF" />
            <circle cx="72" cy="53" r="4.5" fill="#2D1B13" />
            <circle cx="70.5" cy="51.5" r="1.5" fill="#FFFFFF" />
            {/* Soft comforting smile */}
            <path d="M54 71 Q60 75 66 71" stroke="#3B2317" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            {/* Small glowing heart held gently */}
            <path
              d="M60 92 C56 86 48 88 48 94 C48 99 60 106 60 106 C60 106 72 99 72 94 C72 88 64 86 60 92 Z"
              fill="#F43F5E"
              opacity="0.95"
            />
          </>
        )}

        {state === 'breathing' && (
          <>
            {/* Meditative eyes */}
            <path d="M43 54 Q48 57 53 54" stroke="#2D1B13" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M67 54 Q72 57 77 54" stroke="#2D1B13" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Gentle breath "O" mouth */}
            <circle cx="60" cy="72" r="2.5" fill="#3B2317" />
          </>
        )}

        {state === 'crisis' && (
          <>
            {/* Steady, grounded, compassionate presence - no playful winks or bouncing */}
            <circle cx="48" cy="54" r="4" fill="#2D1B13" />
            <circle cx="47" cy="53" r="1.2" fill="#FFFFFF" />
            <circle cx="72" cy="54" r="4" fill="#2D1B13" />
            <circle cx="71" cy="53" r="1.2" fill="#FFFFFF" />
            {/* Steady neutral-warm reassuring mouth */}
            <path d="M55 71 L65 71" stroke="#3B2317" strokeWidth="2" strokeLinecap="round" />
            {/* Calm reassuring eyebrows */}
            <path d="M44 47 Q49 46 53 48" stroke="#8F5C30" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M67 48 Q71 46 76 47" stroke="#8F5C30" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        )}

        {/* Small cute whiskers */}
        <path d="M35 67 L24 65" stroke="#8F5C30" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <path d="M36 71 L25 72" stroke="#8F5C30" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <path d="M85 67 L96 65" stroke="#8F5C30" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <path d="M84 71 L95 72" stroke="#8F5C30" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

        {/* Cute Little Paws */}
        {state !== 'caring' && (
          <>
            <circle cx="42" cy="94" r="8" fill="#8F5C30" />
            <circle cx="78" cy="94" r="8" fill="#8F5C30" />
          </>
        )}
      </svg>
    </div>
  );
}
