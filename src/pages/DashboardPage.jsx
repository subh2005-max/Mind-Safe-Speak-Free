import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, BookOpen, Wind, Phone, ShieldCheck, Heart, ArrowRight, Lock, MessageCircleHeart, Moon, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INITIAL_ROOMS, COMPANIONS } from '../data/mockData';
import MellowMascot from '../components/mascot/MellowMascot';
import CompanionAvatar from '../components/mascot/CompanionAvatar';
import MoodCheckIn from '../components/dashboard/MoodCheckIn';
import RoomCard from '../components/dashboard/RoomCard';

export default function DashboardPage() {
  const { user, currentMood, setIsEmergencyModalOpen, setIsGuidelinesModalOpen } = useApp();

  const companionObj = COMPANIONS.find((c) => c.id === user.companion) || COMPANIONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 animate-fadeIn">
      
      {/* Top Welcome Banner with Starry Accents & Companion Presence */}
      <section className="relative overflow-hidden rounded-4xl bg-gradient-to-r from-amber-100/70 via-rose-50/60 to-lavender-100/60 dark:from-night-800 dark:via-night-850 dark:to-indigo-950/70 p-6 sm:p-8 border border-amber-900/10 dark:border-night-cardBorder shadow-soft transition-colors duration-300">
        
        {/* Soft background ambient clouds & subtle stars */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-amber-200/30 dark:bg-amber-400/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-rose-200/30 dark:bg-indigo-500/15 blur-2xl pointer-events-none" />
        
        {/* Subtle decorative twinkling stars */}
        <div className="absolute top-4 right-1/4 w-1.5 h-1.5 rounded-full bg-amber-300/60 animate-twinkle hidden sm:block" />
        <div className="absolute bottom-6 right-1/3 w-2 h-2 rounded-full bg-sky-300/50 animate-twinkle hidden sm:block" style={{ animationDelay: '1.2s' }} />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Greeting & Companion Mascot */}
          <div className="flex items-center space-x-4 sm:space-x-5 text-center md:text-left">
            <div className="relative flex-shrink-0">
              <CompanionAvatar
                companion={user.companion}
                size="lg"
                state={currentMood === 'overwhelmed' ? 'caring' : 'happy'}
                animated={true}
              />
            </div>

            <div>
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 bg-amber-200/70 dark:bg-amber-950/60 px-3 py-0.5 rounded-full border border-amber-300/40 dark:border-amber-800/40">
                  Sanctuary Online
                </span>
                <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                  {user.alias}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/60 dark:bg-night-700/80 text-stone-600 dark:text-stone-300 hidden sm:inline">
                  Companion: {companionObj.name} the {companionObj.species}
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
                Welcome back, {user.alias}
              </h1>
              <p className="text-stone-600 dark:text-stone-300 text-xs sm:text-sm max-w-lg mt-0.5 leading-relaxed">
                Take a soft, quiet breath. You are safe here. No grades, no judgment, and no identities—just fellow students finding peace together.
              </p>
            </div>
          </div>

          {/* Right Action Tools: Emergency & Profile */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 flex-shrink-0">
            <button
              onClick={() => setIsEmergencyModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 text-white" />
              <span>Emergency Support (24/7)</span>
            </button>

            <Link
              to="/profile"
              className="px-4 py-2.5 rounded-2xl bg-white dark:bg-night-800 hover:bg-stone-50 dark:hover:bg-night-700 text-stone-700 dark:text-stone-200 font-semibold text-xs border border-stone-200 dark:border-night-cardBorder shadow-xs transition"
            >
              Change Mascot ({companionObj.name})
            </Link>
          </div>

        </div>
      </section>

      {/* Grid: Mood Check-in & Quick Sanctuaries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Mood Check-In (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2">
          <MoodCheckIn />
        </div>

        {/* Quick Sanctuaries Card */}
        <div className="bg-white/90 dark:bg-night-card backdrop-blur-md rounded-4xl p-6 sm:p-7 shadow-soft border border-amber-900/5 dark:border-night-cardBorder flex flex-col justify-between transition-colors duration-300">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Gentle Pathways
              </span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <h3 className="font-bold text-stone-900 dark:text-white text-lg mb-2">
              Where would your mind like to rest?
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mb-4 leading-relaxed">
              Explore private reflections, guided breathwork, or talk with Mellow.
            </p>

            <div className="space-y-2.5">
              <Link
                to="/ai-companion"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 hover:bg-amber-100/70 dark:hover:bg-amber-950/50 border border-amber-200/60 dark:border-amber-800/40 transition group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-xl bg-amber-200/80 dark:bg-amber-800/60 text-amber-900 dark:text-amber-200">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-900 dark:text-white block group-hover:text-amber-900 dark:group-hover:text-amber-300">
                      Talk to Mellow
                    </span>
                    <span className="text-[10px] text-stone-500 dark:text-stone-400">Empathetic AI listener</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-amber-800 dark:group-hover:text-amber-300 transform group-hover:translate-x-0.5 transition" />
              </Link>

              <Link
                to="/journal"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-lavender-50/70 dark:bg-purple-950/30 hover:bg-lavender-100/70 dark:hover:bg-purple-950/50 border border-lavender-200/60 dark:border-purple-800/40 transition group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-xl bg-lavender-200/80 dark:bg-purple-800/60 text-lavender-900 dark:text-purple-200">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-900 dark:text-white block group-hover:text-lavender-900 dark:group-hover:text-purple-300">
                      Private Journal
                    </span>
                    <span className="text-[10px] text-stone-500 dark:text-stone-400">Talk to yourself safely</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-lavender-800 dark:group-hover:text-purple-300 transform group-hover:translate-x-0.5 transition" />
              </Link>

              <Link
                to="/activities"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/50 border border-emerald-200/60 dark:border-emerald-800/40 transition group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-xl bg-emerald-200/80 dark:bg-emerald-800/60 text-emerald-900 dark:text-emerald-200">
                    <Wind className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-900 dark:text-white block group-hover:text-emerald-900 dark:group-hover:text-emerald-300">
                      Breathing & Grounding
                    </span>
                    <span className="text-[10px] text-stone-500 dark:text-stone-400">Box breathing & 5-4-3-2-1</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transform group-hover:translate-x-0.5 transition" />
              </Link>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100 dark:border-night-cardBorder flex items-center justify-between text-[11px] text-stone-400">
            <span className="flex items-center space-x-1">
              <Lock className="w-3 h-3 text-stone-400" />
              <span>Offline Local Storage</span>
            </span>
            <button
              onClick={() => setIsGuidelinesModalOpen(true)}
              className="text-amber-800 dark:text-amber-400 hover:underline font-medium"
            >
              Safety Rules
            </button>
          </div>
        </div>

      </div>

      {/* Community Rooms Section (4 Visually Distinct Cards Preserved) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Anonymous Student Circles
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-1">
              Community Support Rooms
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-0.5">
              Choose the emotional weather that matches your heart today.
            </p>
          </div>

          <span className="text-xs text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-night-800 px-3 py-1.5 rounded-full border border-stone-200 dark:border-night-cardBorder self-start sm:self-auto">
            128 students resting across rooms
          </span>
        </div>

        {/* 4 Themed Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {INITIAL_ROOMS.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      {/* Gentle Bottom Reassurance & Peer Support Notice */}
      <section className="p-6 rounded-3xl bg-amber-50/70 dark:bg-night-card border border-amber-200/60 dark:border-night-cardBorder flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-300">
        <div className="flex items-center space-x-3 text-center sm:text-left">
          <MellowMascot state="caring" size="sm" />
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            <strong className="text-stone-900 dark:text-white block font-bold">Mind Safe Speak Free Community Pledge:</strong>
            We are college peers walking together in kindness. This is a non-clinical safe haven. If you ever feel in immediate danger, please reach out to professional services.
          </p>
        </div>

        <button
          onClick={() => setIsEmergencyModalOpen(true)}
          className="flex-shrink-0 px-4 py-2 rounded-xl bg-white dark:bg-night-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 border border-stone-200 dark:border-night-cardBorder text-rose-700 dark:text-rose-400 text-xs font-bold shadow-xs transition"
        >
          View Crisis Numbers
        </button>
      </section>

    </div>
  );
}
