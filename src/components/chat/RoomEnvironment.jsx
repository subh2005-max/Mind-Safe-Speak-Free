import React from 'react';

/**
 * Immersive thematic room background environments using lightweight SVG and CSS
 * Themes: 'calm-waves' | 'study-lamp' | 'campfire-night' | 'quiet-forest'
 */
export default function RoomEnvironment({ theme }) {
  if (theme === 'quiet-forest') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none bg-gradient-to-b from-emerald-100 via-teal-50 to-green-100/70">
        {/* Soft Sunbeams in mist */}
        <div className="absolute -top-10 left-1/4 w-72 h-96 bg-amber-100/30 rotate-12 blur-2xl transform" />
        
        {/* Floating leaf particles */}
        <div className="absolute top-16 left-12 w-2 h-1.5 rounded-full bg-emerald-600/20 animate-float" />
        <div className="absolute top-28 right-24 w-2.5 h-2 rounded-full bg-teal-700/20 animate-float" style={{ animationDelay: '1.5s' }} />

        {/* Layered Pine Trees Silhouettes at the bottom */}
        <div className="absolute bottom-0 inset-x-0 h-44 opacity-25 flex items-end justify-between px-2">
          <svg viewBox="0 0 1000 240" preserveAspectRatio="none" className="w-full h-full fill-emerald-900">
            {/* Background tree layer */}
            <polygon points="50,240 100,60 150,240" opacity="0.4" />
            <polygon points="120,240 180,80 240,240" opacity="0.4" />
            <polygon points="280,240 340,40 400,240" opacity="0.5" />
            <polygon points="450,240 500,70 550,240" opacity="0.4" />
            <polygon points="620,240 680,50 740,240" opacity="0.5" />
            <polygon points="790,240 850,90 910,240" opacity="0.4" />
            
            {/* Foreground layered trees */}
            <polygon points="20,240 70,100 120,240" opacity="0.8" />
            <polygon points="200,240 260,30 320,240" opacity="0.8" />
            <polygon points="380,240 430,110 480,240" opacity="0.8" />
            <polygon points="560,240 620,40 680,240" opacity="0.9" />
            <polygon points="730,240 780,100 830,240" opacity="0.8" />
            <polygon points="870,240 930,60 990,240" opacity="0.8" />
          </svg>
        </div>
      </div>
    );
  }

  if (theme === 'campfire-night') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none bg-gradient-to-b from-[#0B0F19] via-[#111827] to-[#1A1F36]">
        {/* Soft Moonlight Glow */}
        <div className="absolute top-6 right-10 w-24 h-24 rounded-full bg-amber-100/10 blur-xl" />
        
        {/* Twinkling Constellations */}
        <div className="absolute top-12 left-16 w-1.5 h-1.5 rounded-full bg-white animate-twinkle" />
        <div className="absolute top-24 left-1/3 w-2 h-2 rounded-full bg-amber-200/80 animate-twinkle" style={{ animationDelay: '0.8s' }} />
        <div className="absolute top-8 right-1/4 w-1.5 h-1.5 rounded-full bg-sky-200 animate-twinkle" style={{ animationDelay: '1.6s' }} />
        <div className="absolute top-36 right-12 w-2 h-2 rounded-full bg-white/70 animate-twinkle" style={{ animationDelay: '2.4s' }} />
        <div className="absolute top-20 left-10 w-1 h-1 rounded-full bg-white/50 animate-twinkle" style={{ animationDelay: '1.2s' }} />

        {/* Mountain Silhouettes */}
        <div className="absolute bottom-16 inset-x-0 h-32 opacity-40">
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="w-full h-full fill-indigo-950">
            <polygon points="0,200 180,70 350,200" />
            <polygon points="260,200 480,40 700,200" />
            <polygon points="620,200 820,80 1000,200" />
          </svg>
        </div>

        {/* Glowing Campfire Ambiance at bottom center */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 h-32 bg-amber-500/20 rounded-full blur-2xl animate-pulse" />
      </div>
    );
  }

  if (theme === 'study-lamp') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none bg-gradient-to-b from-amber-100/80 via-orange-50/60 to-amber-100/40">
        {/* Warm Lamp Glow Cone */}
        <div className="absolute -top-10 -right-10 w-80 h-80 rounded-full bg-amber-300/25 blur-3xl" />
        
        {/* Window with night view on the left */}
        <div className="absolute top-10 left-8 w-24 h-32 rounded-t-2xl bg-indigo-950/20 border-2 border-white/40 shadow-inner flex flex-col justify-between p-2">
          <div className="flex justify-end space-x-1">
            <div className="w-1 h-1 bg-amber-200 rounded-full animate-twinkle" />
          </div>
          <div className="w-full h-0.5 bg-white/30" />
          <div className="w-full text-center text-[9px] text-amber-200/60 font-mono">
            night
          </div>
        </div>

        {/* Soft books & tea steam silhouette at the bottom right */}
        <div className="absolute bottom-4 right-10 opacity-20 hidden md:block">
          <div className="w-24 h-5 bg-amber-900 rounded-md mb-1" />
          <div className="w-28 h-6 bg-amber-800 rounded-md" />
        </div>
      </div>
    );
  }

  // calm-waves (Ocean)
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none bg-gradient-to-b from-sky-100/80 via-cyan-50/60 to-blue-100/70">
      {/* Soft Pastel Sun */}
      <div className="absolute top-6 right-16 w-20 h-20 rounded-full bg-amber-200/40 blur-xl" />
      
      {/* Gentle drifting clouds */}
      <div className="absolute top-12 left-10 w-32 h-10 bg-white/60 rounded-full blur-sm animate-float" />
      <div className="absolute top-20 right-1/4 w-40 h-12 bg-white/50 rounded-full blur-sm animate-float" style={{ animationDelay: '2s' }} />

      {/* Layered undulating ocean waves at bottom */}
      <div className="absolute bottom-0 inset-x-0 h-36 opacity-30">
        <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="w-full h-full fill-sky-500">
          <path d="M0,80 C200,160 400,20 600,90 C800,160 1000,20 1200,80 L1200,200 L0,200 Z" />
        </svg>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-24 opacity-40">
        <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="w-full h-full fill-sky-700">
          <path d="M0,110 C300,50 600,150 900,80 C1050,45 1150,130 1200,110 L1200,200 L0,200 Z" />
        </svg>
      </div>
    </div>
  );
}
