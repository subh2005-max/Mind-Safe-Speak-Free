import React from 'react';
import { Shield, Check, Heart, X, Lock, EyeOff } from 'lucide-react';
import { COMMUNITY_GUIDELINES } from '../../data/mockData';
import MellowMascot from '../mascot/MellowMascot';

export default function GuidelinesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-night-800 rounded-3xl shadow-soft-xl border border-stone-200 dark:border-night-cardBorder overflow-hidden max-h-[90vh] flex flex-col transition-colors">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-amber-50 via-cream-100 to-rose-50 dark:from-night-800 dark:via-night-700 dark:to-night-800 border-b border-stone-100 dark:border-night-cardBorder flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <MellowMascot state="caring" size="md" />
            <div>
              <h2 className="text-lg font-bold text-stone-900 dark:text-white">Community Safety & Guidelines</h2>
              <p className="text-xs text-stone-600 dark:text-night-muted">The sacred principles that keep our student sanctuary warm</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-full hover:bg-white/80 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-stone-700 dark:text-night-text">
          {/* Anonymity Banner */}
          <div className="p-4 rounded-2xl bg-lavender-50 dark:bg-lavender-950/30 border border-lavender-200 dark:border-lavender-900/40 flex items-start space-x-3">
            <EyeOff className="w-5 h-5 text-lavender-700 dark:text-lavender-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-lavender-900 dark:text-lavender-200">
              <strong className="block font-bold mb-0.5 text-lavender-950 dark:text-lavender-100">How Anonymity Works Here</strong>
              Your college email verifies that you are an enrolled student, but your email is never shown, linked, or disclosed to peers. You interact strictly through your generated alias and companion guide.
            </div>
          </div>

          <div className="space-y-3">
            {COMMUNITY_GUIDELINES.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-stone-50 dark:bg-night-700/60 hover:bg-stone-100/60 dark:hover:bg-night-600/60 border border-stone-200 dark:border-night-cardBorder transition"
              >
                <div className="flex items-center space-x-2.5 mb-1.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {idx + 1}
                  </div>
                  <h3 className="font-bold text-stone-900 dark:text-white text-sm">{item.title}</h3>
                </div>
                <p className="text-xs text-stone-600 dark:text-night-muted pl-7 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-950 dark:text-amber-200 space-y-1">
            <span className="font-bold block">Important Prototype Security Notice:</span>
            <p className="text-stone-700 dark:text-night-muted text-[11px] leading-relaxed">
              This application is a frontend demonstration prototype. Local storage is unencrypted. Do not post deeply confidential secrets or sensitive credentials.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 dark:bg-night-900 border-t border-stone-100 dark:border-night-cardBorder flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition"
          >
            I Agree & Understand
          </button>
        </div>
      </div>
    </div>
  );
}
