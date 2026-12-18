import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Phone, Shield, Sparkles, BookOpen, Wind, Compass, User, HelpCircle, HeartHandshake } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import CompanionAvatar from '../mascot/CompanionAvatar';
import ThemeToggle from '../common/ThemeToggle';

export default function Navbar() {
  const { user, setIsEmergencyModalOpen, setIsGuidelinesModalOpen } = useApp();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Sanctuary', icon: Compass },
    { to: '/rooms', label: 'Community', icon: HeartHandshake },
    { to: '/ai-companion', label: 'Talk to Mellow', icon: Sparkles },
    { to: '/journal', label: 'Journal', icon: BookOpen },
    { to: '/activities', label: 'Calm & Breathe', icon: Wind },
    { to: '/resources', label: 'Resources', icon: Shield }
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream-50/90 dark:bg-night-900/90 backdrop-blur-md border-b border-amber-900/5 dark:border-night-cardBorder shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <CompanionAvatar companion={user.companion} size="sm" state="happy" animated={true} />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-display font-extrabold text-stone-900 dark:text-white text-base sm:text-lg tracking-tight group-hover:text-amber-800 dark:group-hover:text-amber-300 transition">
                  Mind Safe
                </span>
                <span className="font-display font-medium text-amber-700 dark:text-amber-300 text-xs sm:text-sm px-2 py-0.5 bg-amber-100/70 dark:bg-amber-950/60 rounded-full border border-amber-200/50 dark:border-amber-800/40">
                  Speak Free
                </span>
              </div>
              <p className="text-[10px] text-stone-500 dark:text-stone-400 hidden sm:block tracking-wide">
                Speak freely. Stay anonymous. Be heard.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 bg-stone-100/70 dark:bg-night-800/80 p-1.5 rounded-2xl border border-stone-200/50 dark:border-night-cardBorder">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-white dark:bg-night-700 text-stone-900 dark:text-amber-200 shadow-sm font-bold'
                        : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Tools: Theme, Emergency, Guidelines, Profile */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Global Light/Dark Theme Toggle */}
            <ThemeToggle variant="icon-only" />

            {/* Direct Prominent Emergency Button */}
            <button
              onClick={() => setIsEmergencyModalOpen(true)}
              className="flex items-center space-x-1.5 px-3 sm:px-4 py-2 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/80 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/60 font-bold text-xs shadow-sm hover:shadow transition-all group animate-gentle-pulse"
              title="Immediate Crisis & Emergency Support"
            >
              <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <Phone className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
              <span className="hidden sm:inline">Emergency Help</span>
              <span className="sm:hidden">Help</span>
            </button>

            {/* Guidelines & Safety Tooltip */}
            <button
              onClick={() => setIsGuidelinesModalOpen(true)}
              className="p-2 sm:px-3 sm:py-2 rounded-2xl text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-night-800 border border-transparent hover:border-stone-200 dark:hover:border-night-cardBorder text-xs font-medium transition"
              title="Community Guidelines & Safety Pledge"
            >
              <HelpCircle className="w-4 h-4 sm:mr-1 inline" />
              <span className="hidden md:inline">Guidelines</span>
            </button>

            {/* Profile Avatar / Anonymous Identity Pill */}
            <Link
              to="/profile"
              className="flex items-center space-x-2 pl-1.5 pr-3 py-1 bg-white dark:bg-night-800 hover:bg-amber-50/50 dark:hover:bg-night-700 border border-stone-200 dark:border-night-cardBorder hover:border-amber-200 dark:hover:border-amber-500/40 rounded-2xl shadow-sm transition group"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-100/60 dark:bg-night-700 flex items-center justify-center overflow-hidden">
                <CompanionAvatar companion={user.companion} size="xs" />
              </div>
              <div className="text-left hidden sm:block">
                <span className="text-[10px] text-stone-400 dark:text-stone-400 block leading-tight font-medium">Identity</span>
                <span className="text-xs font-bold text-stone-800 dark:text-slate-100 group-hover:text-amber-900 dark:group-hover:text-amber-300 leading-tight block">
                  {user.alias}
                </span>
              </div>
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}
