import React from 'react';
import { ArrowRight, Sparkles, Heart, Shield, Moon, Star } from 'lucide-react';
import StarrySky from '../common/StarrySky';
import DaylightLandscape from '../common/DaylightLandscape';
import ThemeToggle from '../common/ThemeToggle';
import { useApp } from '../../context/AppContext';

/**
 * Animated Landing Experience:
 * - A friendly, smiling boy and adorable companion otter.
 * - Starry Night mode: Deep starry night sky, luminous crescent moon, glowing lantern, and twinkling constellations.
 * - Daylight mode: Radiant blue sky, fluffy cumulus clouds, distant peaks, rolling green hills, and lush sunlit meadow.
 * - Direct "Enter your safe space" CTA and instant skip option.
 */
export default function CuteLandingIntro({ onEnter, onSkip }) {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative min-h-screen w-full flex flex-col items-center justify-between px-4 py-6 sm:py-8 overflow-hidden select-none z-20 transition-colors duration-500 ${
        isDark ? 'bg-[#070B14] text-white' : 'bg-[#E0F2FE] text-stone-900'
      }`}
    >
      {/* Background: Starry Night or Daylight Countryside */}
      {isDark ? (
        <StarrySky showMoon={true} showClouds={true} density="high" nebula={true} />
      ) : (
        <DaylightLandscape />
      )}

      {/* Top Header Bar */}
      <header className="relative z-20 w-full max-w-5xl flex items-center justify-between px-2 sm:px-4">
        <div
          className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full border shadow-sm backdrop-blur-md transition-colors ${
            isDark
              ? 'bg-white/10 border-white/15 text-amber-200'
              : 'bg-white/85 border-emerald-200/80 text-emerald-900 shadow-xs'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full animate-ping ${
              isDark ? 'bg-emerald-400' : 'bg-emerald-600'
            }`}
          />
          <span className="text-[11px] font-bold tracking-wider uppercase">
            Mind Safe Sanctuary
          </span>
        </div>

        <div className="flex items-center space-x-2.5">
          <ThemeToggle
            variant="icon-only"
            className={
              isDark
                ? 'bg-white/10 hover:bg-white/20 border-white/20 text-amber-200'
                : 'bg-white/85 hover:bg-white border-emerald-200/70 text-emerald-800 shadow-xs'
            }
          />
          {onSkip && (
            <button
              onClick={onSkip}
              className={`text-xs px-3.5 py-1.5 rounded-full border transition shadow-xs ${
                isDark
                  ? 'text-stone-300 hover:text-white bg-white/10 hover:bg-white/20 border-white/15'
                  : 'text-stone-700 hover:text-stone-950 bg-white/85 hover:bg-white border-emerald-200/80'
              }`}
            >
              Skip to Entry →
            </button>
          )}
        </div>
      </header>

      {/* Center Stage: The Heartwarming Boy & Cute Mascot Scene */}
      <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center text-center my-auto py-2">
        {/* Glowing Aura & Stars around the characters */}
        <div className="relative w-80 h-76 sm:w-96 sm:h-84 flex items-center justify-center">
          {/* Luminous Warm Light Aura */}
          <div
            className={`absolute inset-4 rounded-full blur-3xl transition-all duration-700 ${
              isDark
                ? 'bg-gradient-to-tr from-amber-400/20 via-sky-400/15 to-indigo-500/20 animate-pulse'
                : 'bg-gradient-to-tr from-amber-300/35 via-emerald-200/30 to-sky-200/35'
            }`}
          />
          <div
            className={`absolute bottom-6 w-48 h-32 rounded-full blur-2xl ${
              isDark ? 'bg-amber-300/15' : 'bg-amber-200/25'
            }`}
          />

          {/* Starlight Sparkles */}
          <div
            className={`absolute top-4 left-6 animate-twinkle ${
              isDark ? 'text-amber-300' : 'text-amber-500'
            }`}
          >
            <Sparkles className="w-5 h-5 filter drop-shadow-[0_0_8px_rgba(253,224,71,0.9)]" />
          </div>
          <div
            className={`absolute top-10 right-8 animate-twinkle ${
              isDark ? 'text-sky-200' : 'text-sky-500'
            }`}
            style={{ animationDelay: '1.2s' }}
          >
            <Sparkles className="w-4 h-4 filter drop-shadow-[0_0_8px_rgba(186,230,253,0.9)]" />
          </div>
          <div
            className={`absolute bottom-20 left-4 animate-twinkle ${
              isDark ? 'text-amber-200' : 'text-emerald-500'
            }`}
            style={{ animationDelay: '2.1s' }}
          >
            <Star className="w-3.5 h-3.5 fill-current filter drop-shadow-[0_0_6px_rgba(254,240,138,0.8)]" />
          </div>
          <div
            className={`absolute top-1/2 -right-2 animate-twinkle ${
              isDark ? 'text-rose-300' : 'text-rose-500'
            }`}
            style={{ animationDelay: '0.8s' }}
          >
            <Sparkles className="w-4 h-4 filter drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]" />
          </div>

          {/* Vector Illustration: Smiling Boy with Cute Otter Mascot & Warm Lantern Glow */}
          <div className="relative z-10 w-72 h-72 sm:w-84 sm:h-80 animate-hug-breathe">
            <svg
              viewBox="0 0 260 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-2xl overflow-visible"
            >
              <defs>
                {/* Gradients */}
                <linearGradient id="jacketGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38749B" />
                  <stop offset="100%" stopColor="#1C4460" />
                </linearGradient>
                <linearGradient id="otterFurGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A77045" />
                  <stop offset="100%" stopColor="#6C4121" />
                </linearGradient>
                <linearGradient id="lanternGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFBEB" />
                  <stop offset="50%" stopColor="#FDE047" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>

              {/* Background Trees Silhouettes in soft mist */}
              <polygon
                points="15,220 28,150 42,220"
                fill={isDark ? '#132337' : '#15803D'}
                opacity={isDark ? 0.6 : 0.55}
              />
              <polygon
                points="35,220 50,135 65,220"
                fill={isDark ? '#172B42' : '#16A34A'}
                opacity={isDark ? 0.7 : 0.65}
              />
              <polygon
                points="195,220 212,130 230,220"
                fill={isDark ? '#172B42' : '#16A34A'}
                opacity={isDark ? 0.7 : 0.65}
              />
              <polygon
                points="215,220 230,155 245,220"
                fill={isDark ? '#132337' : '#15803D'}
                opacity={isDark ? 0.6 : 0.55}
              />

              {/* Distant Warm Glowing Cabin Window in trees */}
              <rect
                x="22"
                y="180"
                width="14"
                height="12"
                rx="2"
                fill="#FDE047"
                opacity={isDark ? 0.75 : 0.85}
              />
              <line x1="29" y1="180" x2="29" y2="192" stroke="#451A03" strokeWidth="1" />
              <line x1="22" y1="186" x2="36" y2="186" stroke="#451A03" strokeWidth="1" />

              {/* Ground & Meadow Shore */}
              <ellipse
                cx="130"
                cy="225"
                rx="120"
                ry="22"
                fill={isDark ? '#0C1B2E' : '#15803D'}
              />
              <ellipse
                cx="130"
                cy="220"
                rx="90"
                ry="14"
                fill={isDark ? '#17314E' : '#22C55E'}
                opacity="0.8"
              />
              {/* River water reflection ripples / shoreline crest */}
              <path
                d="M70 230 C100 228 160 228 190 230"
                stroke={isDark ? '#38BDF8' : '#86EFAC'}
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity={isDark ? 0.4 : 0.75}
              />

              {/* Characters Group with Gentle Sway */}
              <g className="animate-gentle-sway" style={{ transformOrigin: '130px 210px' }}>
                {/* ================= BOY CHARACTER (Left) ================= */}
                <g id="boyCharacter">
                  {/* Boy Body & Blue Travel Jacket */}
                  <path
                    d="M50 145 C45 130 70 120 95 120 C120 120 135 130 135 155 C135 190 120 215 95 215 C70 215 55 190 50 145 Z"
                    fill="url(#jacketGrad)"
                  />

                  {/* Jacket Hood folded on back */}
                  <path
                    d="M60 128 C65 118 105 118 120 128 C122 136 60 136 60 128 Z"
                    fill="#1C4460"
                  />

                  {/* Inner T-shirt */}
                  <path d="M85 122 Q95 130 105 122 L102 145 L88 145 Z" fill="#D97706" />

                  {/* Jacket zipper & collar */}
                  <line
                    x1="95"
                    y1="125"
                    x2="95"
                    y2="200"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                  />

                  {/* Boy Neck */}
                  <rect x="88" y="105" width="14" height="18" fill="#FCD3A1" rx="4" />

                  {/* Boy Head */}
                  <ellipse cx="95" cy="78" rx="28" ry="30" fill="#FFE0B8" />

                  {/* Rosy Cheeks */}
                  <ellipse cx="78" cy="88" rx="7" ry="4.5" fill="#FF8A8A" opacity="0.8" />
                  <ellipse cx="112" cy="88" rx="7" ry="4.5" fill="#FF8A8A" opacity="0.8" />

                  {/* Brown Curly Boy Hair */}
                  <path
                    d="M66 70 C64 45 80 34 98 34 C120 34 132 46 128 72 C120 62 110 60 100 66 C88 60 76 62 66 70 Z"
                    fill="#4A2810"
                  />
                  {/* Hair Curls/Tufts */}
                  <circle cx="82" cy="42" r="10" fill="#4A2810" />
                  <circle cx="102" cy="40" r="12" fill="#583114" />
                  <circle cx="118" cy="46" r="10" fill="#4A2810" />
                  <circle cx="70" cy="54" r="8" fill="#4A2810" />
                  <circle cx="68" cy="68" r="7" fill="#4A2810" />

                  {/* Expressive Catchlight Eyes */}
                  <ellipse cx="82" cy="76" rx="4.5" ry="5.5" fill="#291508" />
                  <circle cx="80.5" cy="73.5" r="1.8" fill="#FFFFFF" />
                  <circle cx="83.5" cy="78" r="0.9" fill="#FFFFFF" />

                  <ellipse cx="108" cy="76" rx="4.5" ry="5.5" fill="#291508" />
                  <circle cx="106.5" cy="73.5" r="1.8" fill="#FFFFFF" />
                  <circle cx="109.5" cy="78" r="0.9" fill="#FFFFFF" />

                  {/* Eyebrows */}
                  <path
                    d="M76 68 Q82 64 88 67"
                    stroke="#4A2810"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M102 67 Q108 64 114 68"
                    stroke="#4A2810"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Cute Button Nose */}
                  <ellipse cx="95" cy="82" rx="2" ry="1.5" fill="#EA580C" opacity="0.75" />

                  {/* Big Warm Happy Smile */}
                  <path d="M84 90 Q95 104 106 90" fill="#881337" />
                  {/* Teeth */}
                  <path d="M86 91 Q95 96 104 91 Z" fill="#FFFFFF" />

                  {/* Boy's Left Arm wrapped gently around the otter */}
                  <path
                    d="M120 145 C132 145 155 155 160 170 C155 176 138 174 130 162 Z"
                    fill="#1C4460"
                  />
                  <ellipse cx="160" cy="170" rx="6" ry="5" fill="#FFE0B8" />

                  {/* Boy's Right Arm holding the glowing flashlight/lantern */}
                  <path
                    d="M68 150 C62 165 72 195 90 195 C98 195 98 185 90 180 C80 175 76 160 76 150 Z"
                    fill="#29577A"
                  />
                  <ellipse cx="94" cy="190" rx="7" ry="5.5" fill="#FFE0B8" />

                  {/* Glowing Flashlight / Lantern in hand */}
                  <rect x="91" y="174" width="8" height="24" rx="3" fill="#1E293B" />
                  <circle cx="95" cy="172" r="7" fill="url(#lanternGlow)" />
                  <circle
                    cx="95"
                    cy="172"
                    r="16"
                    fill="#FDE047"
                    opacity="0.3"
                    className="animate-ping"
                  />
                </g>

                {/* ================= CUTE OTTER MASCOT (Right) ================= */}
                <g id="otterCompanion">
                  {/* Fluffy Otter Body */}
                  <path
                    d="M140 140 C135 125 175 115 195 125 C215 135 220 180 215 210 C210 220 145 220 140 210 C135 190 135 155 140 140 Z"
                    fill="url(#otterFurGrad)"
                  />

                  {/* Cream Fur Tummy & Chest */}
                  <path
                    d="M148 150 C150 138 185 138 190 150 C195 175 190 205 170 210 C155 205 145 175 148 150 Z"
                    fill="#FDF4E7"
                  />

                  {/* Cute Round Otter Ears */}
                  <circle cx="148" cy="118" r="9" fill="#6C4121" />
                  <circle cx="148" cy="118" r="5" fill="#FCECD2" />
                  <circle cx="204" cy="118" r="9" fill="#6C4121" />
                  <circle cx="204" cy="118" r="5" fill="#FCECD2" />

                  {/* Otter Head */}
                  <ellipse cx="176" cy="132" rx="32" ry="26" fill="url(#otterFurGrad)" />

                  {/* Cream Muzzle & Face Patch */}
                  <ellipse cx="176" cy="140" rx="24" ry="16" fill="#FDF4E7" />
                  <ellipse cx="176" cy="146" rx="16" ry="10" fill="#FCECD2" />

                  {/* Cute Black Otter Nose */}
                  <ellipse cx="176" cy="135" rx="5.5" ry="3.8" fill="#291508" />

                  {/* Open Joyful Mouth & Pink Tongue */}
                  <path d="M168 144 Q176 154 184 144" fill="#881337" />
                  <path d="M172 147 Q176 153 180 147 Z" fill="#FB7185" />

                  {/* Whiskers */}
                  <line
                    x1="158"
                    y1="138"
                    x2="142"
                    y2="135"
                    stroke="#9A6237"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="158"
                    y1="143"
                    x2="140"
                    y2="144"
                    stroke="#9A6237"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="194"
                    y1="138"
                    x2="210"
                    y2="135"
                    stroke="#9A6237"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="194"
                    y1="143"
                    x2="212"
                    y2="144"
                    stroke="#9A6237"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />

                  {/* Rosy Cheeks */}
                  <ellipse cx="156" cy="140" rx="5" ry="3.5" fill="#FFA5A5" opacity="0.8" />
                  <ellipse cx="196" cy="140" rx="5" ry="3.5" fill="#FFA5A5" opacity="0.8" />

                  {/* Big Expressive Sparkling Otter Eyes */}
                  <ellipse cx="163" cy="128" rx="4.5" ry="5.5" fill="#1C1917" />
                  <circle cx="161.5" cy="125.5" r="1.8" fill="#FFFFFF" />
                  <circle cx="164.5" cy="130" r="0.9" fill="#FFFFFF" />

                  <ellipse cx="189" cy="128" rx="4.5" ry="5.5" fill="#1C1917" />
                  <circle cx="187.5" cy="125.5" r="1.8" fill="#FFFFFF" />
                  <circle cx="190.5" cy="130" r="0.9" fill="#FFFFFF" />

                  {/* Cute Paws resting happily */}
                  <circle cx="152" cy="178" r="8" fill="#6C4121" />
                  <circle cx="196" cy="178" r="8" fill="#6C4121" />

                  {/* Otter Tail curving happily */}
                  <path
                    d="M214 195 Q232 205 228 220"
                    stroke="#6C4121"
                    strokeWidth="10"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>

                {/* NOTE: Floating heart was removed per user instruction */}
              </g>
            </svg>
          </div>
        </div>

        {/* Project Branding & Emotionally Comforting Tagline */}
        <div className="space-y-2.5 max-w-md mx-auto mt-1">
          <div
            className={`inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full text-xs font-semibold transition-colors ${
              isDark
                ? 'bg-amber-400/15 border border-amber-300/30 text-amber-200'
                : 'bg-white/85 border border-emerald-200/80 text-emerald-900 shadow-xs'
            }`}
          >
            <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
            <span>A gentle haven for student minds</span>
          </div>

          <h1
            className={`font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-sm transition-colors ${
              isDark ? 'text-white' : 'text-stone-900'
            }`}
          >
            Mind Safe{' '}
            <span className={isDark ? 'text-amber-300' : 'text-emerald-700'}>Speak Free</span>
          </h1>

          <p
            className={`text-base sm:text-lg font-medium tracking-wide transition-colors ${
              isDark ? 'text-amber-100/90' : 'text-emerald-950 font-semibold'
            }`}
          >
            Speak freely. Stay anonymous. Be heard.
          </p>

          <p
            className={`text-xs sm:text-sm leading-relaxed max-w-sm mx-auto transition-colors ${
              isDark ? 'text-slate-300' : 'text-stone-700 font-medium'
            }`}
          >
            You don’t have to carry college anxiety or loneliness all by yourself. Welcome to your
            warm, judgment-free space.
          </p>
        </div>

        {/* CTA Button: Enter your safe space */}
        <div className="mt-6 w-full max-w-xs space-y-3">
          <button
            onClick={onEnter}
            className="w-full py-4 px-6 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-black rounded-2xl shadow-xl hover:shadow-amber-400/30 transition transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2 text-base group"
          >
            <span>Enter your safe space</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>

          <div
            className={`flex items-center justify-center space-x-4 text-xs transition-colors ${
              isDark ? 'text-slate-400' : 'text-stone-700 font-semibold'
            }`}
          >
            <span className="flex items-center space-x-1">
              <Shield
                className={`w-3.5 h-3.5 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}
              />
              <span>100% Anonymous</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <Moon
                className={`w-3.5 h-3.5 ${isDark ? 'text-amber-300' : 'text-indigo-600'}`}
              />
              <span>Peer Sanctuary</span>
            </span>
          </div>
        </div>
      </div>

      {/* Footer Quiet Reassurance */}
      <footer
        className={`relative z-20 text-center text-[11px] py-2 transition-colors ${
          isDark ? 'text-slate-400' : 'text-stone-600 font-medium'
        }`}
      >
        Mind Safe Speak Free • Non-clinical compassionate student sanctuary
      </footer>
    </div>
  );
}
