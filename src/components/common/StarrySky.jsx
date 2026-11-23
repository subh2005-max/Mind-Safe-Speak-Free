import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';

/**
 * Reusable Star-Studded Night Sky Component
 * Features glowing crescent moon, tiny twinkling stars of varying sizes,
 * soft drifting clouds, and subtle cosmic nebula gradients.
 */
export default function StarrySky({
  showMoon = true,
  showClouds = true,
  density = 'normal',
  nebula = true,
  forceNight = false,
  className = ''
}) {
  const { theme } = useApp();
  const isDark = forceNight || theme === 'dark';

  // Deterministic star field so it doesn't re-randomize on every re-render
  const stars = useMemo(() => {
    const count = density === 'high' ? 48 : density === 'low' ? 22 : 36;
    const items = [];
    for (let i = 0; i < count; i++) {
      const x = ((i * 37 + 13) % 98) + 1; // 1% to 99%
      const y = ((i * 53 + 7) % 94) + 2;  // 2% to 96%
      const size = (i % 3 === 0 ? 2.5 : i % 2 === 0 ? 1.8 : 1.2);
      const delay = (i * 0.4) % 3.5;
      const opacity = i % 4 === 0 ? 0.85 : i % 3 === 0 ? 0.65 : 0.45;
      const color = i % 5 === 0 ? '#FEF08A' : i % 7 === 0 ? '#BAE6FD' : '#FFFFFF';
      items.push({ id: i, x, y, size, delay, opacity, color });
    }
    return items;
  }, [density]);

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none transition-colors duration-700 ${
        isDark
          ? 'bg-gradient-to-b from-[#070B14] via-[#0B1120] to-[#121B33]'
          : 'bg-gradient-to-b from-[#FDFCF7] via-[#FAF7F2] to-[#F5EFE6]'
      } ${className}`}
      aria-hidden="true"
    >
      {/* Distant Nebula Glows */}
      {nebula && (
        <>
          <div
            className={`absolute -top-24 right-1/4 w-96 h-96 rounded-full blur-3xl transition-opacity duration-700 ${
              isDark ? 'bg-indigo-600/15' : 'bg-amber-200/25'
            }`}
          />
          <div
            className={`absolute top-1/3 -left-20 w-80 h-80 rounded-full blur-3xl transition-opacity duration-700 ${
              isDark ? 'bg-violet-600/10' : 'bg-rose-200/20'
            }`}
          />
          <div
            className={`absolute -bottom-20 right-10 w-96 h-80 rounded-full blur-3xl transition-opacity duration-700 ${
              isDark ? 'bg-sky-600/10' : 'bg-sky-200/25'
            }`}
          />
        </>
      )}

      {/* Crescent Moon */}
      {showMoon && (
        <div className="absolute top-8 right-8 sm:top-12 sm:right-16 z-0">
          {/* Moon Glow Aura */}
          <div
            className={`absolute -inset-4 rounded-full blur-xl animate-pulse ${
              isDark ? 'bg-amber-200/20' : 'bg-amber-300/15'
            }`}
          />
          <svg
            viewBox="0 0 100 100"
            className="w-16 h-16 sm:w-20 sm:h-20 animate-moon-aura filter drop-shadow-md"
          >
            {/* Soft Crescent Moon */}
            <path
              d="M70,15 A42,42 0 1,0 85,75 A34,34 0 1,1 70,15 Z"
              fill={isDark ? '#FEF9C3' : '#FDE68A'}
              opacity={isDark ? 0.95 : 0.85}
            />
            {/* Tiny crater texture */}
            <circle cx="48" cy="40" r="3" fill="#FACC15" opacity="0.3" />
            <circle cx="38" cy="55" r="4.5" fill="#FACC15" opacity="0.25" />
            <circle cx="52" cy="65" r="2.5" fill="#FACC15" opacity="0.3" />
            {/* Soft moon sparkle */}
            <path
              d="M86,28 Q88,20 90,28 Q98,30 90,32 Q88,40 86,32 Q78,30 86,28 Z"
              fill="#FFFFFF"
              className="animate-ping"
              opacity="0.75"
            />
          </svg>
        </div>
      )}

      {/* Floating Gentle Clouds */}
      {showClouds && (
        <>
          <div
            className={`absolute top-24 left-1/12 w-64 h-16 rounded-full blur-md animate-float ${
              isDark ? 'bg-slate-700/15' : 'bg-white/60'
            }`}
            style={{ animationDuration: '7s' }}
          />
          <div
            className={`absolute top-44 right-1/4 w-80 h-20 rounded-full blur-md animate-float ${
              isDark ? 'bg-indigo-950/25' : 'bg-amber-50/50'
            }`}
            style={{ animationDuration: '9s', animationDelay: '2s' }}
          />
        </>
      )}

      {/* Twinkling Stars (visible in dark mode, or forceNight mode) */}
      {(isDark || forceNight) && (
        <div className="absolute inset-0">
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute rounded-full animate-twinkle"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: star.color,
                opacity: star.opacity,
                animationDelay: `${star.delay}s`,
                boxShadow: star.size > 2 ? `0 0 4px ${star.color}` : 'none'
              }}
            />
          ))}
        </div>
      )}

      {/* Floating Sparkles in Light Mode */}
      {!isDark && !forceNight && (
        <div className="absolute inset-0 opacity-40">
          {stars.slice(0, 16).map((sparkle) => (
            <div
              key={sparkle.id}
              className="absolute rounded-full bg-amber-400/40 animate-gentle-pulse"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                width: `${sparkle.size * 1.5}px`,
                height: `${sparkle.size * 1.5}px`,
                animationDelay: `${sparkle.delay}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
