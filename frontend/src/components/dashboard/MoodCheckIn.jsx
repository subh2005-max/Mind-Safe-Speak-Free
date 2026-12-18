import React, { useState } from 'react';
import { Smile, Meh, Frown, AlertCircle, Heart, Send, Check, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MOOD_OPTIONS, MOOD_RESPONSES } from '../../data/mockData';

export default function MoodCheckIn() {
  const { currentMood, currentMoodNote, updateMood } = useApp();
  const [selectedMood, setSelectedMood] = useState(currentMood || 'okay');
  const [note, setNote] = useState(currentMoodNote || '');
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);

  const handleSelectMood = (moodId) => {
    setSelectedMood(moodId);
    setHasSaved(true);
    updateMood(moodId, note);
    setTimeout(() => setHasSaved(false), 3000);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    updateMood(selectedMood, note);
    setShowNoteInput(false);
    setHasSaved(true);
    setTimeout(() => setHasSaved(false), 3000);
  };

  return (
    <div className="bg-white/90 dark:bg-night-card backdrop-blur-md rounded-4xl p-6 sm:p-8 shadow-soft border border-amber-900/5 dark:border-night-cardBorder relative overflow-hidden transition-all duration-300">
      
      {/* Decorative Warm & Starlit Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-amber-200/30 dark:from-indigo-500/15 via-rose-100/20 dark:via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-950/60 px-3 py-0.5 rounded-full border border-amber-200/60 dark:border-amber-800/40">
                Daily Pause
              </span>
              <span className="text-[11px] text-stone-400 dark:text-stone-400">Private on your device</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-1">
              How are you feeling today?
            </h2>
          </div>
          {hasSaved && (
            <div className="mt-2 sm:mt-0 flex items-center space-x-1.5 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/50 animate-fadeIn">
              <Check className="w-3.5 h-3.5" />
              <span>Saved to your daily rhythm</span>
            </div>
          )}
        </div>

        {/* Mood Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
          {MOOD_OPTIONS.map((opt) => {
            const isSelected = selectedMood === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => handleSelectMood(opt.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-3xl border-2 transition-all transform hover:-translate-y-0.5 ${
                  isSelected
                    ? `${opt.color} dark:bg-opacity-20 shadow-md border-current scale-102 font-bold ring-2 ring-amber-400/40 dark:ring-amber-400/30`
                    : 'bg-stone-50/70 dark:bg-night-800/60 border-stone-200/80 dark:border-night-cardBorder hover:bg-stone-100/80 dark:hover:bg-night-750 text-stone-700 dark:text-stone-300'
                }`}
              >
                <span className="text-2xl sm:text-3xl mb-1.5 transform transition-transform hover:scale-110">
                  {opt.emoji}
                </span>
                <span className="text-xs sm:text-sm font-semibold">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Gentle Non-Judgmental Reassurance */}
        {selectedMood && (
          <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 my-3 flex items-start space-x-3 text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed animate-fadeIn">
            <Heart className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-stone-900 dark:text-amber-200 block mb-0.5">Mellow whispers:</span>
              <p className="text-stone-700 dark:text-stone-300">{MOOD_RESPONSES[selectedMood]}</p>
            </div>
          </div>
        )}

        {/* Optional Reflection Note */}
        {!showNoteInput ? (
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setShowNoteInput(true)}
              className="text-xs text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 font-semibold underline underline-offset-4 decoration-amber-300 dark:decoration-amber-500 transition"
            >
              {note ? 'Edit your private reflection note' : '+ Add a private note about today (Optional)'}
            </button>
            {note && (
              <span className="text-xs text-stone-400 dark:text-stone-400 italic max-w-xs truncate">
                "{note}"
              </span>
            )}
          </div>
        ) : (
          <form onSubmit={handleSaveNote} className="mt-3 space-y-2 animate-fadeIn">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What's floating in your head right now? (Only stored locally on your device)"
              rows={2}
              className="w-full p-3.5 rounded-2xl border border-stone-200 dark:border-night-cardBorder text-xs text-stone-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white dark:bg-night-800"
            />
            <div className="flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowNoteInput(false)}
                className="px-3 py-1.5 text-xs text-stone-500 hover:text-stone-700 dark:hover:text-stone-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition"
              >
                Save Note
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
