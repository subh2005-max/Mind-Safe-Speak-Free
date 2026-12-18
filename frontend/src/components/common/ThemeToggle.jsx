import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ThemeToggle({ className = '', variant = 'pill' }) {
  const { theme, toggleTheme } = useApp();
  const isDark = theme === 'dark';

  if (variant === 'icon-only') {
    return (
      <button
        onClick={toggleTheme}
        className={`p-2 rounded-2xl transition-all duration-300 relative group select-none ${
          isDark
            ? 'bg-night-800/80 text-amber-300 hover:bg-night-700 border border-night-cardBorder hover:border-amber-400/40 shadow-sm'
            : 'bg-white/80 text-amber-700 hover:bg-amber-50 border border-amber-200/60 hover:border-amber-400/60 shadow-xs'
        } ${className}`}
        aria-label={isDark ? 'Switch to warm daylight' : 'Switch to starry night'}
        title={isDark ? 'Switch to Day Sanctuary' : 'Switch to Starry Night'}
      >
        <div className="relative w-5 h-5 flex items-center justify-center">
          {isDark ? (
            <Sun className="w-4 h-4 transform rotate-0 hover:rotate-90 transition-transform duration-500 fill-amber-300/20" />
          ) : (
            <Moon className="w-4 h-4 transform rotate-0 hover:-rotate-45 transition-transform duration-500 fill-amber-700/20" />
          )}
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-2xl transition-all duration-300 relative group select-none text-xs font-semibold ${
        isDark
          ? 'bg-night-800/90 text-amber-200 hover:bg-night-750 border border-night-cardBorder hover:border-amber-300/40 shadow-sm'
          : 'bg-white/90 text-stone-700 hover:bg-amber-50/70 border border-amber-200/70 hover:border-amber-300 shadow-xs'
      } ${className}`}
      aria-label={isDark ? 'Switch to warm daylight' : 'Switch to starry night'}
      title={isDark ? 'Switch to Day Sanctuary' : 'Switch to Starry Night'}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <Sun className="w-3.5 h-3.5 text-amber-300 transform rotate-0 group-hover:rotate-45 transition-transform duration-500" />
        ) : (
          <Moon className="w-3.5 h-3.5 text-indigo-700 transform rotate-0 group-hover:-rotate-12 transition-transform duration-500" />
        )}
      </div>
      <span>{isDark ? 'Starry Night' : 'Soft Daylight'}</span>
    </button>
  );
}
