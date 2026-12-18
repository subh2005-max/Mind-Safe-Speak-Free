import React from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight, Waves, Flame, Lamp, Trees } from 'lucide-react';

export default function RoomCard({ room }) {
  const isCampfire = room.id === 'campfire-night';

  // Visual header illustration depending on theme
  const renderThemeIllustration = () => {
    switch (room.theme) {
      case 'ocean':
        return (
          <div className="h-24 w-full relative overflow-hidden rounded-2xl bg-gradient-to-b from-sky-200 to-cyan-100 dark:from-sky-900/60 dark:to-cyan-950/40 flex items-center justify-center">
            {/* Sun */}
            <div className="absolute top-3 right-6 w-8 h-8 rounded-full bg-amber-200/80 dark:bg-amber-300/60 blur-xs" />
            {/* Layered ocean waves */}
            <div className="absolute -bottom-1 inset-x-0">
              <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="w-full h-14 text-sky-400 dark:text-sky-600 opacity-60">
                <path d="M0.00,49.98 C150.00,150.00 349.20,-50.00 500.00,49.98 L500.00,150.00 L0.00,150.00 Z" fill="currentColor"></path>
              </svg>
            </div>
            <div className="absolute -bottom-2 inset-x-0">
              <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="w-full h-12 text-sky-600 dark:text-sky-800 opacity-70">
                <path d="M0.00,70 C180.00,20 280.00,120 500.00,70 L500.00,150.00 L0.00,150.00 Z" fill="currentColor"></path>
              </svg>
            </div>
            <div className="relative z-10 flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-night-900/80 backdrop-blur-md shadow-xs border border-white/40 dark:border-night-cardBorder">
              <Waves className="w-4 h-4 text-sky-700 dark:text-sky-300" />
              <span className="text-xs font-bold text-sky-900 dark:text-sky-200">Gentle Tides</span>
            </div>
          </div>
        );

      case 'study':
        return (
          <div className="h-24 w-full relative overflow-hidden rounded-2xl bg-gradient-to-b from-amber-200 to-orange-100 dark:from-amber-950/70 dark:to-orange-950/50 flex items-center justify-center">
            {/* Cozy window with stars */}
            <div className="absolute top-2 left-4 w-12 h-14 bg-indigo-950/25 dark:bg-indigo-950/60 rounded-t-lg border border-white/40 dark:border-white/20 flex items-center justify-center">
              <div className="w-1 h-1 bg-amber-200 rounded-full animate-twinkle" />
            </div>
            {/* Soft Warm Lamp Glow */}
            <div className="absolute bottom-2 right-8 w-12 h-12 bg-amber-400/40 rounded-full blur-md" />
            <div className="relative z-10 flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-night-900/80 backdrop-blur-md shadow-xs border border-white/40 dark:border-night-cardBorder">
              <Lamp className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              <span className="text-xs font-bold text-amber-900 dark:text-amber-200">Quiet Study Nook</span>
            </div>
          </div>
        );

      case 'campfire':
        return (
          <div className="h-24 w-full relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center">
            {/* Stars */}
            <div className="absolute top-3 left-6 w-1 h-1 bg-white rounded-full animate-twinkle" />
            <div className="absolute top-6 right-10 w-1.5 h-1.5 bg-amber-200 rounded-full animate-twinkle" style={{ animationDelay: '1s' }} />
            {/* Campfire glow */}
            <div className="absolute bottom-2 w-14 h-14 bg-amber-500/30 rounded-full blur-md" />
            <div className="relative z-10 flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 backdrop-blur-md shadow-xs">
              <Flame className="w-4 h-4 text-amber-400 animate-flicker" />
              <span className="text-xs font-bold text-amber-200">Warm Hearth</span>
            </div>
          </div>
        );

      case 'forest':
        return (
          <div className="h-24 w-full relative overflow-hidden rounded-2xl bg-gradient-to-b from-emerald-200 to-teal-100 dark:from-emerald-950/70 dark:to-teal-950/50 flex items-center justify-center">
            {/* Pine tree silhouettes */}
            <div className="absolute bottom-0 inset-x-0 flex justify-around opacity-60">
              <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[36px] border-b-emerald-700 dark:border-b-emerald-600" />
              <div className="w-0 h-0 border-l-[22px] border-l-transparent border-r-[22px] border-r-transparent border-b-[48px] border-b-teal-800 dark:border-b-teal-700" />
              <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[40px] border-b-emerald-800 dark:border-b-emerald-700" />
            </div>
            <div className="relative z-10 flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-night-900/80 backdrop-blur-md shadow-xs border border-white/40 dark:border-night-cardBorder">
              <Trees className="w-4 h-4 text-emerald-800 dark:text-emerald-300" />
              <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200">Deep Canopy</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`rounded-3xl p-5 border-2 transition-all duration-300 hover:shadow-soft-lg flex flex-col justify-between ${
        isCampfire
          ? 'bg-gradient-to-b from-slate-900 to-indigo-950 text-white border-indigo-900/60 dark:border-indigo-800'
          : `bg-gradient-to-b ${room.cardBg} dark:bg-none dark:bg-night-card ${room.cardBorder} dark:border-night-cardBorder text-stone-800 dark:text-slate-100`
      }`}
    >
      <div>
        {/* Visual Illustration */}
        <div className="mb-4">{renderThemeIllustration()}</div>

        {/* Header & Participant Count */}
        <div className="flex items-center justify-between mb-2">
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
              isCampfire
                ? 'bg-indigo-900/80 text-indigo-200 border-indigo-700'
                : `${room.badgeBg} dark:bg-night-800 dark:border-night-cardBorder dark:text-stone-300`
            }`}
          >
            {room.subtitle}
          </span>
          <div
            className={`flex items-center space-x-1 text-xs font-medium ${
              isCampfire ? 'text-slate-300' : 'text-stone-500 dark:text-stone-400'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{room.activeParticipants} resting</span>
          </div>
        </div>

        {/* Room Title */}
        <h3
          className={`text-lg sm:text-xl font-bold tracking-tight mb-1.5 ${
            isCampfire ? 'text-white' : 'text-stone-900 dark:text-white'
          }`}
        >
          {room.title}
        </h3>

        {/* Room Description */}
        <p
          className={`text-xs sm:text-sm leading-relaxed mb-3 ${
            isCampfire ? 'text-slate-300' : 'text-stone-600 dark:text-stone-300'
          }`}
        >
          {room.description}
        </p>

        {/* Ambient Note */}
        <p
          className={`text-[11px] italic mb-4 ${
            isCampfire ? 'text-amber-200/80' : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          {room.ambientNote}
        </p>
      </div>

      {/* Join Room CTA */}
      <Link
        to={`/room/${room.id}`}
        className={`w-full py-2.5 px-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition-all shadow-sm ${
          isCampfire
            ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
            : 'bg-stone-900 dark:bg-amber-500 hover:bg-amber-700 dark:hover:bg-amber-400 text-white dark:text-slate-950'
        }`}
      >
        <span>Enter Room</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
