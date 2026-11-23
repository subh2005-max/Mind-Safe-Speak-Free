import React from 'react';
import { Phone, AlertTriangle, ShieldCheck, Heart, X, ExternalLink, HelpCircle } from 'lucide-react';
import { HELPLINES_INDIA } from '../../data/mockData';
import MellowMascot from '../mascot/MellowMascot';

export default function EmergencyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-night-800 rounded-3xl shadow-soft-xl border border-rose-100 dark:border-night-cardBorder overflow-hidden max-h-[92vh] flex flex-col transition-colors">
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-rose-500 via-rose-600 to-amber-600 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-2xl backdrop-blur-md">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Emergency Support & Crisis Resources</h2>
              <p className="text-xs text-rose-100">Immediate, confidential human help available 24/7</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-stone-700 dark:text-night-text text-sm">
          {/* Important Safety Notice */}
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-start space-x-3.5">
            <AlertTriangle className="w-6 h-6 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-rose-900 dark:text-rose-200">If you or someone else is in immediate physical danger:</p>
              <p className="text-rose-800 dark:text-rose-300 text-xs mt-1 leading-relaxed">
                Please call emergency services immediately or go to the nearest hospital casualty ward. Mind Safe Speak Free is an anonymous peer-support prototype and <strong>cannot dispatch emergency responders or provide medical intervention</strong>.
              </p>
              <div className="mt-2.5 flex items-center space-x-2">
                <a
                  href="tel:112"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl shadow-sm transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Emergency 112 (India)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mellow Reassurance */}
          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40">
            <MellowMascot state="crisis" size="md" />
            <div className="text-xs text-stone-700 dark:text-night-text leading-relaxed">
              <span className="font-bold text-amber-950 dark:text-amber-300 block text-sm">You do not have to carry this alone.</span>
              It is okay to pause and reach out for human hands. People who understand what you are going through are ready to listen without judgment.
            </div>
          </div>

          {/* Verified Crisis Helplines */}
          <div>
            <h3 className="font-bold text-stone-900 dark:text-white text-base mb-3 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Free & Verified Mental Health Helplines (India)</span>
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {HELPLINES_INDIA.map((line, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-stone-50 dark:bg-night-700/60 hover:bg-rose-50/40 dark:hover:bg-night-600/60 border border-stone-200 dark:border-night-cardBorder transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-stone-900 dark:text-white text-sm">{line.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-medium">
                        Active
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500 dark:text-night-muted mb-2">{line.hours}</p>
                    <p className="text-xs text-stone-600 dark:text-night-text line-clamp-2 leading-relaxed">
                      {line.description}
                    </p>
                  </div>

                  <a
                    href={`tel:${line.number.replace(/\s+/g, '')}`}
                    className="mt-3 inline-flex items-center justify-center space-x-1.5 w-full py-2 bg-stone-900 dark:bg-night-500 hover:bg-rose-600 dark:hover:bg-rose-600 text-white text-xs font-semibold rounded-xl transition-colors shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call {line.number}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Trusted Person Template */}
          <div className="p-4 rounded-2xl bg-lavender-50 dark:bg-lavender-950/30 border border-lavender-200 dark:border-lavender-900/40">
            <h4 className="font-bold text-lavender-900 dark:text-lavender-300 text-xs uppercase tracking-wider mb-1.5 flex items-center space-x-1.5">
              <Heart className="w-4 h-4 text-lavender-700 dark:text-lavender-400" />
              <span>Reach Out to a Trusted Person</span>
            </h4>
            <p className="text-xs text-stone-600 dark:text-night-muted mb-2">
              If speaking on a call feels overwhelming right now, consider texting a friend, family member, or college mentor:
            </p>
            <div className="p-3 rounded-xl bg-white dark:bg-night-900 border border-lavender-200 dark:border-night-cardBorder text-xs italic text-stone-700 dark:text-night-text select-all">
              "Hey, I'm going through a really rough patch right now and having a hard time. Can you stay with me or chat for a few minutes?"
            </div>
          </div>

          {/* Prototype Disclosure */}
          <p className="text-[11px] text-center text-stone-400 dark:text-night-muted">
            Prototype Disclaimer: Helplines provided above are authentic public crisis services in India. Mind Safe Speak Free is an educational frontend project and does not track calls or personal data.
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-stone-50 dark:bg-night-900 border-t border-stone-100 dark:border-night-cardBorder flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-stone-200 dark:bg-night-700 hover:bg-stone-300 dark:hover:bg-night-600 text-stone-800 dark:text-white font-semibold text-xs transition"
          >
            Return to Sanctuary
          </button>
        </div>
      </div>
    </div>
  );
}
