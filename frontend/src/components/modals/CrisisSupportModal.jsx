import React from 'react';
import { ShieldAlert, Phone, Heart, ArrowRight, X } from 'lucide-react';
import { HELPLINES_INDIA } from '../../data/mockData';
import MellowMascot from '../mascot/MellowMascot';

export default function CrisisSupportModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white dark:bg-night-800 rounded-3xl shadow-2xl border-2 border-rose-300 dark:border-rose-700/60 overflow-hidden max-h-[92vh] flex flex-col transition-colors">
        {/* Banner */}
        <div className="bg-rose-50 dark:bg-rose-950/40 border-b border-rose-100 dark:border-rose-900/40 p-6 text-center">
          <div className="flex justify-center mb-3">
            <MellowMascot state="crisis" size="lg" animated={false} />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 text-xs font-bold uppercase tracking-wider mb-2">
            Priority Crisis Safety Notice
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
            We hear you, and we care about your safety.
          </h2>
          <p className="text-stone-600 dark:text-night-muted text-xs sm:text-sm mt-2 max-w-md mx-auto leading-relaxed">
            Our prototype detected words indicating severe emotional distress or self-harm. Please know that your life has profound value and there is supportive help right now.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-stone-700 dark:text-night-text">
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40">
            <p className="font-semibold text-amber-950 dark:text-amber-300 mb-1">What to do right this second:</p>
            <ul className="list-disc list-inside space-y-1 text-amber-900 dark:text-amber-200/90 text-xs leading-relaxed">
              <li>Place both feet firmly on the floor and take three long, slow exhales.</li>
              <li>Step away from any sharp or dangerous items.</li>
              <li>Connect with a trained professional who knows how to support you.</li>
            </ul>
          </div>

          <h3 className="font-bold text-stone-900 dark:text-white text-sm">Immediate Support Services (Free & Confidential)</h3>
          
          <div className="space-y-2.5">
            {HELPLINES_INDIA.slice(0, 3).map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 dark:bg-night-700/60 border border-stone-200 dark:border-night-cardBorder">
                <div>
                  <p className="font-bold text-stone-900 dark:text-white text-xs">{item.name}</p>
                  <p className="text-[11px] text-stone-500 dark:text-night-muted">{item.hours}</p>
                </div>
                <a
                  href={`tel:${item.number.replace(/\s+/g, '')}`}
                  className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {item.number}</span>
                </a>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-stone-500 dark:text-night-muted italic bg-stone-100 dark:bg-night-900 p-3 rounded-xl border border-stone-200 dark:border-night-cardBorder">
            * Prototype Rule Disclaimer: This automatic safety screen was activated by keyword matching in your browser. It does not replace a clinical psychiatric assessment or automated emergency response.
          </p>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 dark:bg-night-900 border-t border-stone-100 dark:border-night-cardBorder flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-stone-500 dark:text-night-muted hover:text-stone-800 dark:hover:text-white text-xs font-semibold px-3 py-2 transition-colors"
          >
            I am safe for now (Dismiss)
          </button>
          <a
            href="tel:14416"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md transition"
          >
            <Phone className="w-4 h-4" />
            <span>Connect to Tele-MANAS (14416)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
