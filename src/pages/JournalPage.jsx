import React, { useState } from 'react';
import {
  BookOpen,
  Plus,
  Search,
  Trash2,
  Edit3,
  Calendar,
  Lock,
  Sparkles,
  Check,
  X,
  AlertCircle,
  Clock,
  Heart
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GUIDED_JOURNAL_PROMPTS, MOOD_OPTIONS } from '../data/mockData';
import MellowMascot from '../components/mascot/MellowMascot';

export default function JournalPage() {
  const {
    journalEntries,
    saveJournalEntry,
    updateJournalEntry,
    deleteJournalEntry
  } = useApp();

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('calm');
  const [promptUsed, setPromptUsed] = useState('');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMood, setFilterMood] = useState('all');

  const startNewEntry = (prompt = '') => {
    setTitle('');
    setContent('');
    setMood('calm');
    setPromptUsed(prompt);
    setEditingId(null);
    setIsCreating(true);
  };

  const startEditEntry = (entry) => {
    setTitle(entry.title);
    setContent(entry.content);
    setMood(entry.mood);
    setPromptUsed(entry.promptUsed || '');
    setEditingId(entry.id);
    setIsCreating(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    if (editingId) {
      updateJournalEntry(editingId, {
        title: title.trim() || 'Untitled Reflection',
        content: content.trim(),
        mood,
        promptUsed
      });
    } else {
      saveJournalEntry({
        title,
        content,
        mood,
        promptUsed
      });
    }

    setIsCreating(false);
    setEditingId(null);
    setTitle('');
    setContent('');
    setPromptUsed('');
  };

  // Filtered entries
  const filteredEntries = journalEntries.filter((entry) => {
    const matchesSearch =
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMood = filterMood === 'all' || entry.mood === filterMood;
    return matchesSearch && matchesMood;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-lavender-100/70 via-cream-100 to-amber-50/70 dark:from-night-800 dark:via-night-850 dark:to-purple-950/60 border border-lavender-200/60 dark:border-night-cardBorder shadow-soft flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-colors duration-300">
        <div className="flex items-center space-x-4">
          <MellowMascot state="calm" size="lg" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-lavender-900 dark:text-purple-300 bg-lavender-200/70 dark:bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-lavender-300/40 dark:border-purple-800/40">
                Private Sanctuary
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">Talk to Yourself</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
              My Private Journal
            </h1>
            <p className="text-stone-600 dark:text-stone-300 text-xs sm:text-sm max-w-lg mt-0.5 leading-relaxed">
              A gentle, judgment-free notebook. Express unedited emotions, celebrate small wins, or unpack what feels heavy today.
            </p>
          </div>
        </div>

        <button
          onClick={() => startNewEntry()}
          className="flex items-center justify-center space-x-2 px-5 py-3 rounded-2xl bg-stone-900 dark:bg-amber-500 hover:bg-stone-800 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs sm:text-sm shadow-md transition transform hover:-translate-y-0.5 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Write New Entry</span>
        </button>
      </div>

      {/* Strict Privacy Notice */}
      <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-950 dark:text-amber-200 flex items-start space-x-3 transition-colors duration-300">
        <Lock className="w-4 h-4 text-amber-700 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="block font-bold mb-0.5">Local Storage & Privacy Transparency:</strong>
          Journal entries are saved exclusively in your browser’s local storage on this computer. They are <strong>never sent to an AI, never transmitted over the network, and never shared with other students</strong>. Note that local browser storage is not hardware-encrypted.
        </div>
      </div>

      {/* Guided Prompts Carousel / Pills */}
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Gentle Reflection Prompts (Click to Write):
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {GUIDED_JOURNAL_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => startNewEntry(prompt)}
              className="text-xs px-3.5 py-2 rounded-2xl bg-white dark:bg-night-card hover:bg-lavender-50 dark:hover:bg-night-700 hover:text-lavender-900 dark:hover:text-purple-200 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-night-cardBorder shadow-2xs transition text-left"
            >
              💭 "{prompt}"
            </button>
          ))}
        </div>
      </div>

      {/* Create / Edit Form Modal or Inline Drawer */}
      {isCreating && (
        <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-night-card border border-stone-200 dark:border-night-cardBorder shadow-soft-xl animate-fadeIn space-y-4 transition-colors duration-300">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-night-cardBorder">
            <h3 className="text-lg font-bold text-stone-900 dark:text-white flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>{editingId ? 'Edit Journal Entry' : 'New Journal Reflection'}</span>
            </h3>
            <button
              onClick={() => setIsCreating(false)}
              className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-full hover:bg-stone-100 dark:hover:bg-night-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            {promptUsed && (
              <div className="p-3 rounded-2xl bg-lavender-50 dark:bg-purple-950/40 border border-lavender-200 dark:border-purple-800/40 text-xs text-lavender-900 dark:text-purple-200 flex items-center justify-between">
                <span>Prompt: <em>"{promptUsed}"</em></span>
                <button
                  type="button"
                  onClick={() => setPromptUsed('')}
                  className="text-lavender-700 dark:text-purple-300 hover:underline text-[11px] ml-2"
                >
                  Clear prompt
                </button>
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">Entry Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your thought a quiet name..."
                className="w-full px-4 py-2.5 rounded-2xl border border-stone-200 dark:border-night-cardBorder bg-white dark:bg-night-800 text-sm text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            {/* Mood selector for entry */}
            <div>
              <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">Mood for this moment</label>
              <div className="flex flex-wrap gap-2">
                {MOOD_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMood(opt.id)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition ${
                      mood === opt.id
                        ? `${opt.color} dark:bg-opacity-30 border-current font-bold ring-2 ring-amber-400/20`
                        : 'bg-stone-50 dark:bg-night-800 border-stone-200 dark:border-night-cardBorder text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-night-700'
                    }`}
                  >
                    <span>{opt.emoji}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Content Body */}
            <div>
              <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">Your Honest Thoughts</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write freely. No one is grading your grammar, feeling, or coherence..."
                rows={6}
                required
                className="w-full p-4 rounded-2xl border border-stone-200 dark:border-night-cardBorder bg-white dark:bg-night-800 text-sm text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 leading-relaxed font-sans"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-night-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-2xl bg-stone-900 dark:bg-amber-500 hover:bg-stone-800 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-md transition"
              >
                {editingId ? 'Update Entry' : 'Save Privately'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-night-card p-3.5 rounded-2xl border border-stone-200/80 dark:border-night-cardBorder shadow-2xs transition-colors duration-300">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your reflections..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-stone-200 dark:border-night-cardBorder bg-stone-50 dark:bg-night-800 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* Mood Filter */}
        <div className="flex items-center space-x-1.5 self-end sm:self-auto overflow-x-auto w-full sm:w-auto">
          <span className="text-[11px] text-stone-400 mr-1 hidden sm:inline">Mood:</span>
          <button
            onClick={() => setFilterMood('all')}
            className={`px-2.5 py-1 rounded-xl text-xs font-semibold transition ${
              filterMood === 'all'
                ? 'bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 font-bold'
                : 'bg-stone-100 dark:bg-night-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-night-700'
            }`}
          >
            All ({journalEntries.length})
          </button>
          {MOOD_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setFilterMood(opt.id)}
              className={`px-2.5 py-1 rounded-xl text-xs font-medium transition flex items-center space-x-1 ${
                filterMood === opt.id
                  ? 'bg-amber-600 dark:bg-amber-600 text-white font-bold'
                  : 'bg-stone-100 dark:bg-night-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-night-700'
              }`}
            >
              <span>{opt.emoji}</span>
              <span className="hidden sm:inline">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Entries List */}
      <div className="space-y-4">
        {filteredEntries.length === 0 ? (
          <div className="p-12 text-center bg-white/60 dark:bg-night-card rounded-3xl border border-stone-200 dark:border-night-cardBorder space-y-3 transition-colors duration-300">
            <MellowMascot state="calm" size="md" />
            <h4 className="font-bold text-stone-800 dark:text-white text-base">No reflections match your search</h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto">
              Your thoughts are a gentle garden. Click "Write New Entry" above whenever you want to set down a word.
            </p>
          </div>
        ) : (
          filteredEntries.map((entry) => {
            const moodObj = MOOD_OPTIONS.find((m) => m.id === entry.mood);
            return (
              <div
                key={entry.id}
                className="p-6 rounded-3xl bg-white dark:bg-night-card border border-stone-200 dark:border-night-cardBorder hover:border-amber-200 dark:hover:border-amber-500/40 shadow-soft hover:shadow-soft-lg transition space-y-3 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center space-x-2.5">
                    {moodObj && (
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center space-x-1 ${moodObj.color} dark:bg-opacity-25`}>
                        <span>{moodObj.emoji}</span>
                        <span>{moodObj.label}</span>
                      </span>
                    )}
                    <h3 className="font-bold text-stone-900 dark:text-white text-base sm:text-lg">
                      {entry.title}
                    </h3>
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-stone-400 dark:text-stone-400">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{entry.createdAt}</span>
                    </span>

                    {/* Edit & Delete Actions */}
                    <div className="flex items-center space-x-1 opacity-80 group-hover:opacity-100">
                      <button
                        onClick={() => startEditEntry(entry)}
                        className="p-1.5 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-night-700 rounded-lg transition"
                        title="Edit reflection"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this journal entry? It cannot be restored.')) {
                            deleteJournalEntry(entry.id);
                          }
                        }}
                        className="p-1.5 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition"
                        title="Delete reflection"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {entry.promptUsed && (
                  <p className="text-xs text-lavender-800 dark:text-purple-300 italic bg-lavender-50 dark:bg-purple-950/40 px-3 py-1.5 rounded-xl border border-lavender-100 dark:border-purple-800/40 inline-block">
                    Prompt: "{entry.promptUsed}"
                  </p>
                )}

                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-wrap">
                  {entry.content}
                </p>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
