import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Capacitor } from '@capacitor/core';
import { useThemeStore } from '@/store/useThemeStore';
import { AppShell } from '@/components/layout/AppShell';
import {
  SplashScreen,
  ValueCarouselScreen,
  RoleSelectionScreen,
  PhoneEntryScreen,
  OtpScreen,
  ProfileSetupScreen,
  InterestCaptureScreen,
  NotificationPrimerScreen,
} from '@/screens/auth';
import { HomeScreen, PostDetailView } from '@/screens/home';
import { DiscoverScreen, PinDetailScreen } from '@/screens/discover';
import { RihlaScreen } from '@/screens/rihla';
import {
  TripsScreen,
  TripDetailScreen,
  CreateTripScreen,
  HostRequestsScreen,
  TripChatScreen,
  SafetyPanelScreen,
} from '@/screens/trips';
import {
  ProfileScreen,
  OtherProfileScreen,
  TripArchiveScreen,
  TravelMapView,
  DocumentsWalletScreen,
  EditProfileScreen,
  SettingsScreen,
} from '@/screens/profile';
import { KycScreen } from '@/screens/kyc';
import { DevScreen, NotificationsScreen, SupportScreen } from '@/screens/common';

export const App: React.FC = () => {
  const { theme } = useThemeStore();

  useEffect(() => {
    // Ensure document element class matches active persisted theme
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const themeMeta = document.getElementById('theme-color-meta');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0B0A16' : '#F8F7FC');
    }

    // Capacitor Native Status Bar sync
    if (Capacitor.isNativePlatform()) {
      StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {});
      StatusBar.setStyle({
        style: theme === 'dark' ? Style.Dark : Style.Light,
      }).catch(() => {});
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Route Group — NO TabBar */}
        <Route path="/" element={<SplashScreen />} />
        <Route path="/onboarding" element={<ValueCarouselScreen />} />
        <Route path="/auth/carousel" element={<ValueCarouselScreen />} />
        <Route path="/auth/role" element={<RoleSelectionScreen />} />
        <Route path="/auth/phone" element={<PhoneEntryScreen />} />
        <Route path="/auth/otp" element={<OtpScreen />} />
        <Route path="/auth/profile" element={<ProfileSetupScreen />} />
        <Route path="/auth/interests" element={<InterestCaptureScreen />} />
        <Route path="/auth/notifications" element={<NotificationPrimerScreen />} />
        <Route path="/auth" element={<Navigate to="/auth/phone" replace />} />
        <Route path="/dev" element={<DevScreen />} />
        <Route path="/kyc" element={<KycScreen />} />
        <Route path="/notifications" element={<NotificationsScreen />} />
        <Route path="/support" element={<SupportScreen />} />

        {/* Full-screen push views without bottom TabBar */}
        <Route path="/home/post/:postId" element={<PostDetailView />} />
        <Route path="/post/:postId" element={<PostDetailView />} />
        <Route path="/discover/pin/:pinId" element={<PinDetailScreen />} />
        <Route path="/pin/:pinId" element={<PinDetailScreen />} />
        <Route path="/profile/edit" element={<EditProfileScreen />} />
        <Route path="/profile/settings" element={<SettingsScreen />} />
        <Route path="/profile/documents" element={<DocumentsWalletScreen />} />
        <Route path="/profile/archive" element={<TripArchiveScreen />} />
        <Route path="/profile/map" element={<TravelMapView />} />
        <Route path="/profile/user/:userId" element={<OtherProfileScreen />} />
        <Route path="/profile/user" element={<OtherProfileScreen />} />
        <Route path="/profile/other" element={<OtherProfileScreen />} />

        {/* Connected Travel Full-screen push routes */}
        <Route path="/trips/create" element={<CreateTripScreen />} />
        <Route path="/trips/requests" element={<HostRequestsScreen />} />
        <Route path="/trips/:tripId" element={<TripDetailScreen />} />
        <Route path="/trips/:tripId/chat" element={<TripChatScreen />} />
        <Route path="/trips/:tripId/safety" element={<SafetyPanelScreen />} />

        {/* App Route Group — Wrapped in AppShell with bottom TabBar */}
        <Route element={<AppShell />}>
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/discover" element={<DiscoverScreen />} />
          <Route path="/rihla" element={<RihlaScreen />} />
          <Route path="/trips" element={<TripsScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
        </Route>

        {/* Fallback to root splash */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
