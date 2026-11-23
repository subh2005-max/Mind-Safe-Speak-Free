import React, { useState } from 'react';
import {
  Shield,
  Search,
  BookOpen,
  Phone,
  ExternalLink,
  Heart,
  Sparkles,
  Info,
  Clock,
  Compass,
  ArrowRight
} from 'lucide-react';
import { WELLNESS_RESOURCES, HELPLINES_INDIA } from '../data/mockData';
import MellowMascot from '../components/mascot/MellowMascot';
import { useApp } from '../context/AppContext';

export default function ResourcesPage() {
  const { setIsEmergencyModalOpen } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Academic stress',
    'Anxiety and grounding',
    'Loneliness',
    'Sleep and rest',
    'Emotional wellbeing',
    'Seeking professional support'
  ];

  const filteredResources = WELLNESS_RESOURCES.filter((res) => {
    const matchesCategory =
      selectedCategory === 'All' || res.category === selectedCategory;
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.actionableTip.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-sky-100/70 via-cream-100 to-amber-50/70 dark:from-night-800 dark:via-night-850 dark:to-sky-950/60 border border-sky-200/60 dark:border-night-cardBorder shadow-soft flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-colors duration-300">
        <div className="flex items-center space-x-4">
          <MellowMascot state="listening" size="lg" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-900 dark:text-sky-300 bg-sky-200/70 dark:bg-sky-950/60 px-2.5 py-0.5 rounded-full border border-sky-300/40 dark:border-sky-800/40">
                Knowledge Sanctuary
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">Psychoeducation & Practical Tools</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
              Mental Wellness Resources
            </h1>
            <p className="text-stone-600 dark:text-stone-300 text-xs sm:text-sm max-w-lg mt-0.5 leading-relaxed">
              Carefully curated, non-clinical guides on navigating university life, impostor feelings, campus isolation, and nervous system health.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsEmergencyModalOpen(true)}
          className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-md transition transform hover:-translate-y-0.5 self-start md:self-auto"
        >
          <Phone className="w-4 h-4 text-white" />
          <span>Need Crisis Help Now?</span>
        </button>
      </div>

      {/* Non-Medical Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-950 dark:text-amber-200 flex items-start space-x-3 transition-colors duration-300">
        <Info className="w-4 h-4 text-amber-700 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="block font-bold mb-0.5">Educational Purpose Only:</strong>
          These articles are peer-focused wellness guides and do not constitute clinical psychological diagnosis, psychiatric medical counsel, or therapy. For personalized psychological assessment, connect with your campus student health center or verified helplines.
        </div>
      </div>

      {/* Search and Category Filters */}
      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics (e.g. exams, sleep, burnout, panic)..."
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-night-card rounded-2xl border border-stone-200 dark:border-night-cardBorder text-xs sm:text-sm text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        {/* Category Badges */}
        <div className="flex flex-wrap gap-2 pt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-stone-900 dark:bg-amber-400 text-white dark:text-slate-950 shadow-xs font-bold'
                  : 'bg-white dark:bg-night-card hover:bg-stone-100 dark:hover:bg-night-700 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-night-cardBorder'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="p-6 rounded-3xl bg-white dark:bg-night-card border border-stone-200 dark:border-night-cardBorder hover:border-sky-300 dark:hover:border-sky-500/40 shadow-soft hover:shadow-soft-lg transition flex flex-col justify-between space-y-4 group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border border-sky-100 dark:border-sky-800/40">
                  {res.category}
                </span>
                <span className="text-[11px] text-stone-400 dark:text-stone-400 flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{res.readTime}</span>
                </span>
              </div>

              <h3 className="font-bold text-stone-900 dark:text-white text-base sm:text-lg group-hover:text-sky-900 dark:group-hover:text-sky-300 transition mb-2">
                {res.title}
              </h3>

              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-4">
                {res.summary}
              </p>
            </div>

            {/* Actionable Micro-Tip Card */}
            <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/40 text-xs text-amber-950 dark:text-amber-200">
              <span className="font-bold flex items-center space-x-1 text-amber-900 dark:text-amber-300 mb-1">
                <Sparkles className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                <span>Try This Practice:</span>
              </span>
              <p className="text-stone-700 dark:text-stone-300 leading-relaxed italic">
                "{res.actionableTip}"
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Verified Indian Helplines Section */}
      <div className="mt-12 p-8 rounded-4xl bg-stone-900 dark:bg-night-850 border border-stone-800 dark:border-night-cardBorder text-white space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400 bg-rose-950/80 px-3 py-1 rounded-full border border-rose-800">
              Immediate Safety Lines
            </span>
            <h2 className="text-2xl font-bold mt-2">Verified Crisis Contacts (India)</h2>
            <p className="text-xs text-stone-400 mt-1">
              Free, confidential, and run by qualified clinical professionals. Available 24/7.
            </p>
          </div>

          <button
            onClick={() => setIsEmergencyModalOpen(true)}
            className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition shadow-md self-start sm:self-auto"
          >
            Open Emergency Center
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {HELPLINES_INDIA.slice(0, 3).map((item, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-stone-800/80 dark:bg-night-800 border border-stone-700 dark:border-night-cardBorder flex flex-col justify-between space-y-3"
            >
              <div>
                <h4 className="font-bold text-white text-sm">{item.name}</h4>
                <p className="text-[11px] text-amber-300 font-mono mt-0.5">{item.hours}</p>
                <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <a
                href={`tel:${item.number.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center space-x-1.5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {item.number}</span>
              </a>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
