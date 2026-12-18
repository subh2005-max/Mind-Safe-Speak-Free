import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, HeartHandshake, Sparkles, BookOpen, Wind, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function BottomNav() {
  const { user } = useApp();

  const links = [
    { to: '/', label: 'Sanctuary', icon: Compass },
    { to: '/rooms', label: 'Rooms', icon: HeartHandshake },
    { to: '/ai-companion', label: 'Mellow', icon: Sparkles },
    { to: '/journal', label: 'Journal', icon: BookOpen },
    { to: '/activities', label: 'Breathe', icon: Wind },
    { to: '/profile', label: 'Profile', icon: User }
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-night-900/95 backdrop-blur-lg border-t border-stone-200/80 dark:border-night-cardBorder px-2 py-1.5 shadow-lg transition-colors duration-300">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all ${
                  isActive
                    ? 'text-amber-700 dark:text-amber-300 font-bold scale-105'
                    : 'text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-300'
                }`
              }
            >
              <div className="relative">
                <Icon className="w-5 h-5 mb-0.5" />
              </div>
              <span className="text-[10px] tracking-tight">{link.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
