import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import EmergencyModal from '../modals/EmergencyModal';
import CrisisSupportModal from '../modals/CrisisSupportModal';
import GuidelinesModal from '../modals/GuidelinesModal';
import ReportModal from '../modals/ReportModal';
import Toast from '../common/Toast';
import StarrySky from '../common/StarrySky';
import { useApp } from '../../context/AppContext';

export default function AppLayout() {
  const {
    isEmergencyModalOpen,
    setIsEmergencyModalOpen,
    isCrisisModalOpen,
    setIsCrisisModalOpen,
    isGuidelinesModalOpen,
    setIsGuidelinesModalOpen,
    theme
  } = useApp();

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0B1120] text-stone-800 dark:text-slate-100 flex flex-col selection:bg-amber-200 dark:selection:bg-indigo-900 selection:text-stone-900 font-sans pb-16 lg:pb-0 relative transition-colors duration-300">
      
      {/* Subtle Starry Sky Ambience in Dark Mode / Dreamy Pastels in Light Mode */}
      <StarrySky showMoon={false} showClouds={false} density="low" nebula={true} className="opacity-60" />

      {/* Top Navbar */}
      <Navbar />

      {/* Main Content View */}
      <main className="flex-1 flex flex-col relative z-10">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Global Modals & Notifications */}
      <EmergencyModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />
      <CrisisSupportModal
        isOpen={isCrisisModalOpen}
        onClose={() => setIsCrisisModalOpen(false)}
      />
      <GuidelinesModal
        isOpen={isGuidelinesModalOpen}
        onClose={() => setIsGuidelinesModalOpen(false)}
      />
      <ReportModal />
      <Toast />
    </div>
  );
}
