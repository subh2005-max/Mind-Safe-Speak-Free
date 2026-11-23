import React from 'react';
import { INITIAL_ROOMS } from '../data/mockData';
import RoomCard from '../components/dashboard/RoomCard';
import MellowMascot from '../components/mascot/MellowMascot';
import { HeartHandshake, Shield, HelpCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function RoomsListPage() {
  const { setIsEmergencyModalOpen, setIsGuidelinesModalOpen } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-amber-50 via-cream-100 to-rose-50 dark:from-night-800 dark:via-night-850 dark:to-indigo-950/60 border border-amber-900/10 dark:border-night-cardBorder transition-colors duration-300">
        <div className="flex items-center space-x-4">
          <MellowMascot state="caring" size="lg" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-800/40">
                Anonymous Circles
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400">Peer-Led Sanctuary</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
              Community Support Rooms
            </h1>
            <p className="text-stone-600 dark:text-stone-300 text-xs sm:text-sm max-w-xl mt-0.5">
              Each room has its own atmospheric climate. Join when you want quiet presence, warm solidarity, or a gentle place to unpack academic and emotional weight.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsGuidelinesModalOpen(true)}
            className="px-4 py-2 rounded-2xl bg-white dark:bg-night-card hover:bg-stone-50 dark:hover:bg-night-700 text-stone-700 dark:text-stone-200 text-xs font-bold border border-stone-200 dark:border-night-cardBorder shadow-xs transition"
          >
            Guidelines
          </button>
          <button
            onClick={() => setIsEmergencyModalOpen(true)}
            className="px-4 py-2 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition flex items-center space-x-1.5"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Crisis Support</span>
          </button>
        </div>
      </div>

      {/* 4 Themed Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {INITIAL_ROOMS.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>

      {/* Safety & Protocol Banner */}
      <div className="p-5 rounded-3xl bg-white dark:bg-night-card border border-stone-200/80 dark:border-night-cardBorder text-xs text-stone-600 dark:text-stone-300 flex items-start space-x-3 transition-colors duration-300">
        <Shield className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-stone-900 dark:text-white font-bold block mb-0.5">Community Standard:</strong>
          All messages in community rooms are completely anonymous and stripped of emails or student IDs. Treat each peer with the utmost warmth and respect. If you notice distress requiring medical intervention, please direct peers to our Emergency Support resources.
        </div>
      </div>
    </div>
  );
}
