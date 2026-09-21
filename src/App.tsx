import React, { useEffect } from 'react';
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useThemeStore } from '@/store/useThemeStore';
import { HomeScreen } from '@/screens/home';
import { DiscoverScreen } from '@/screens/discover';
import { RihlaScreen } from '@/screens/rihla';
import { TripsScreen } from '@/screens/trips';
import { ProfileScreen } from '@/screens/profile';
import { DevScreen } from '@/screens/common';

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
  }, [theme]);

  return (
    <MemoryRouter initialEntries={['/dev']}>
      <Routes>
        <Route path="/" element={<Navigate to="/dev" replace />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/discover" element={<DiscoverScreen />} />
        <Route path="/rihla" element={<RihlaScreen />} />
        <Route path="/trips" element={<TripsScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/dev" element={<DevScreen />} />
        <Route path="*" element={<Navigate to="/dev" replace />} />
      </Routes>
    </MemoryRouter>
  );
};

export default App;
