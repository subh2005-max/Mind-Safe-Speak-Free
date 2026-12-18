import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import AppLayout from './components/layout/AppLayout';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import RoomsListPage from './pages/RoomsListPage';
import CommunityRoomPage from './pages/CommunityRoomPage';
import AICompanionPage from './pages/AICompanionPage';
import JournalPage from './pages/JournalPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ResourcesPage from './pages/ResourcesPage';
import EmergencyPage from './pages/EmergencyPage';
import ProfilePage from './pages/ProfilePage';

// Guard for Onboarding
function ProtectedRoute({ children }) {
  const { user } = useApp();
  if (!user.isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Onboarding Flow Route */}
          <Route path="/onboarding" element={<OnboardingPage />} />

          {/* Main App Sanctuary Layout */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<DashboardPage />} />
            <Route path="/rooms" element={<RoomsListPage />} />
            <Route path="/room/:roomId" element={<CommunityRoomPage />} />
            <Route path="/ai-companion" element={<AICompanionPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
