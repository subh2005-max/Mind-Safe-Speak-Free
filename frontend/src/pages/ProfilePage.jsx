import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Shield,
  RefreshCw,
  Trash2,
  LogOut,
  CheckCircle2,
  Lock,
  Sparkles,
  HelpCircle,
  Clock,
  Heart,
  EyeOff,
  Sun,
  Moon,
  Search
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANIONS, MOOD_OPTIONS } from '../data/mockData';
import CompanionAvatar from '../components/mascot/CompanionAvatar';
import MellowMascot from '../components/mascot/MellowMascot';
import ThemeToggle from '../components/common/ThemeToggle';

export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    user,
    setCompanion,
    regenerateAlias,
    moodHistory,
    clearAllLocalData,
    signOut,
    setIsGuidelinesModalOpen,
    setIsEmergencyModalOpen,
    theme
  } = useApp();

  const [isRegenerating, setIsRegenerating] = useState(false);
  const [mascotSearch, setMascotSearch] = useState('');

  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      regenerateAlias();
      setIsRegenerating(false);
    }, 300);
  };

  const handleClearData = () => {
    if (
      window.confirm(
        'Are you sure you want to clear all local data? This will erase saved journal entries, mood check-ins, and reset your anonymous identity on this computer.'
      )
    ) {
      clearAllLocalData();
      navigate('/onboarding');
    }
  };

  const handleSignOut = () => {
    if (window.confirm('Sign out of your anonymous prototype session?')) {
      signOut();
      navigate('/onboarding');
    }
  };

  const activeCompanionObj =
    COMPANIONS.find((c) => c.id === user.companion) || COMPANIONS[0];

  const filteredMascots = COMPANIONS.filter((c) =>
    c.name.toLowerCase().includes(mascotSearch.toLowerCase()) ||
    c.species.toLowerCase().includes(mascotSearch.toLowerCase()) ||
    c.tagline.toLowerCase().includes(mascotSearch.toLowerCase()) ||
    c.traits.some((t) => t.toLowerCase().includes(mascotSearch.toLowerCase()))
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header Profile Identity Card */}
      <div className="p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-amber-50 via-cream-100 to-rose-50 dark:from-night-800 dark:via-night-850 dark:to-indigo-950/70 border border-amber-900/10 dark:border-night-cardBorder shadow-soft flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 transition-colors duration-300">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-3xl bg-white dark:bg-night-700 border border-amber-200/60 dark:border-night-cardBorder shadow-sm flex items-center justify-center p-2 flex-shrink-0">
            <CompanionAvatar companion={user.companion} size="md" state="happy" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-200/60 dark:border-amber-800/40">
                Anonymous Identity
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">Protected</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
              {user.alias}
            </h1>
            <p className="text-stone-500 dark:text-stone-300 text-xs mt-0.5">
              Active Companion: {activeCompanionObj.name} the {activeCompanionObj.species}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 self-start sm:self-auto">
          <button
            onClick={handleRegenerate}
            disabled={isRegenerating}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-2xl bg-white dark:bg-night-800 hover:bg-stone-50 dark:hover:bg-night-700 border border-stone-200 dark:border-night-cardBorder text-stone-800 dark:text-stone-200 font-bold text-xs shadow-xs transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-amber-600 dark:text-amber-400 ${isRegenerating ? 'animate-spin' : ''}`} />
            <span>Roll New Alias</span>
          </button>
        </div>
      </div>

      {/* College Email Privacy Shield Banner */}
      <div className="p-4 rounded-2xl bg-lavender-50 dark:bg-purple-950/30 border border-lavender-200 dark:border-purple-800/40 text-xs text-lavender-950 dark:text-purple-200 flex items-start space-x-3 transition-colors duration-300">
        <EyeOff className="w-5 h-5 text-lavender-700 dark:text-purple-300 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="block font-bold mb-0.5 text-lavender-950 dark:text-purple-200">Identity Privacy In Place:</strong>
          Your college email is stored solely for university verification. It is <strong>never displayed on your profile, never visible in chat rooms, and cannot be searched by other students</strong>. You exist here purely as <span className="font-mono font-bold text-stone-900 dark:text-amber-300">{user.alias}</span>.
        </div>
      </div>

      {/* Expanded 12-Mascot Collection Picker */}
      <div className="bg-white dark:bg-night-card p-6 sm:p-7 rounded-4xl border border-stone-200 dark:border-night-cardBorder shadow-soft space-y-5 transition-colors duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-white flex items-center space-x-2">
              <span>Choose Your Animal Companion Guide</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-normal">
                12 Friends
              </span>
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Switch your companion anytime. Your chosen friend appears on your messages and avatar.
            </p>
          </div>

          {/* Quick Filter Search */}
          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={mascotSearch}
              onChange={(e) => setMascotSearch(e.target.value)}
              placeholder="Search 12 companions..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-stone-50 dark:bg-night-800 border border-stone-200 dark:border-night-cardBorder text-xs text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>

        {/* 12 Companions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[48vh] overflow-y-auto pr-1">
          {filteredMascots.map((companion) => {
            const isSelected = user.companion === companion.id;
            return (
              <div
                key={companion.id}
                onClick={() => setCompanion(companion.id)}
                className={`p-4 rounded-3xl border-2 cursor-pointer transition-all flex flex-col justify-between space-y-3 ${
                  isSelected
                    ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/40 shadow-sm ring-2 ring-amber-400/30'
                    : 'border-stone-200 dark:border-night-cardBorder hover:border-stone-300 dark:hover:border-slate-700 bg-stone-50/50 dark:bg-night-800/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-night-700 shadow-2xs flex items-center justify-center p-1">
                    <CompanionAvatar companion={companion.id} size="sm" state={isSelected ? 'happy' : 'calm'} />
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  )}
                </div>

                <div>
                  <span className="font-bold text-stone-900 dark:text-white text-sm block">
                    {companion.name} ({companion.species})
                  </span>
                  <p className="text-[11px] text-stone-600 dark:text-stone-300 leading-snug mt-1">
                    {companion.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {companion.traits.map((t, i) => (
                    <span
                      key={i}
                      className="text-[9px] px-2 py-0.5 rounded-full bg-stone-100 dark:bg-night-700 text-stone-600 dark:text-stone-300 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Global Sanctuary Appearance & Theme Controls */}
      <div className="bg-white dark:bg-night-card p-6 sm:p-7 rounded-4xl border border-stone-200 dark:border-night-cardBorder shadow-soft space-y-4 transition-colors duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-white">Sanctuary Appearance</h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Switch between gentle daytime cream and peaceful star-studded night sky.
            </p>
          </div>

          <ThemeToggle />
        </div>
      </div>

      {/* Recent Mood Check-in Strip */}
      <div className="bg-white dark:bg-night-card p-6 sm:p-7 rounded-4xl border border-stone-200 dark:border-night-cardBorder shadow-soft space-y-4 transition-colors duration-300">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-white">Your Recent Mood Check-Ins</h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">Saved locally across your check-in history.</p>
          </div>
          <span className="text-xs font-semibold text-stone-400">
            {moodHistory.length} check-ins
          </span>
        </div>

        {moodHistory.length === 0 ? (
          <p className="text-xs text-stone-400 italic">No check-ins recorded yet today.</p>
        ) : (
          <div className="space-y-2.5">
            {moodHistory.slice(0, 5).map((item) => {
              const opt = MOOD_OPTIONS.find((m) => m.id === item.mood);
              return (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-stone-50 dark:bg-night-800 border border-stone-200/80 dark:border-night-cardBorder flex items-center justify-between text-xs"
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="text-xl">{opt?.emoji || '🌿'}</span>
                    <div>
                      <span className="font-bold text-stone-900 dark:text-white capitalize block">
                        Feeling {item.mood}
                      </span>
                      {item.note && (
                        <p className="text-stone-600 dark:text-stone-300 text-[11px] italic mt-0.5">
                          "{item.note}"
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-[11px] text-stone-400 font-mono">
                    {item.date}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Privacy, Storage & Safety Controls */}
      <div className="bg-white dark:bg-night-card p-6 sm:p-7 rounded-4xl border border-stone-200 dark:border-night-cardBorder shadow-soft space-y-5 transition-colors duration-300">
        <div>
          <h2 className="text-lg font-bold text-stone-900 dark:text-white">Privacy & Data Management</h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            Full control over what is stored in your current browser session.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          <button
            onClick={() => setIsGuidelinesModalOpen(true)}
            className="p-4 rounded-2xl border border-stone-200 dark:border-night-cardBorder hover:bg-stone-50 dark:hover:bg-night-800 text-left transition flex items-center justify-between"
          >
            <div>
              <span className="text-xs font-bold text-stone-900 dark:text-white block">Community Guidelines</span>
              <span className="text-[11px] text-stone-500 dark:text-stone-400">Read our anti-harassment pledge</span>
            </div>
            <HelpCircle className="w-4 h-4 text-stone-400" />
          </button>

          <button
            onClick={() => setIsEmergencyModalOpen(true)}
            className="p-4 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/30 hover:bg-rose-100/50 text-left transition flex items-center justify-between"
          >
            <div>
              <span className="text-xs font-bold text-rose-900 dark:text-rose-300 block">Emergency Crisis Hub</span>
              <span className="text-[11px] text-rose-700 dark:text-rose-400">Access verified Indian helplines</span>
            </div>
            <Heart className="w-4 h-4 text-rose-500" />
          </button>
        </div>

        {/* Clear Data & Sign Out */}
        <div className="pt-4 border-t border-stone-100 dark:border-night-cardBorder flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handleClearData}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-2xl bg-stone-100 dark:bg-night-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-stone-700 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 border border-stone-200 dark:border-night-cardBorder text-xs font-semibold transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Local Prototype Data</span>
          </button>

          <button
            onClick={handleSignOut}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-2xl bg-stone-900 dark:bg-amber-500 hover:bg-stone-800 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold transition shadow-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Simulate Sign Out</span>
          </button>
        </div>
      </div>

    </div>
  );
}
