import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { TabBar, TabId } from '@/components/ui/TabBar';

export const AppShell: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Derive active tab from current URL pathname
  const getActiveTab = (): TabId => {
    const path = location.pathname;
    if (path.startsWith('/discover')) return 'discover';
    if (path.startsWith('/rihla')) return 'rihla';
    if (path.startsWith('/trips')) return 'trips';
    if (path.startsWith('/profile')) return 'profile';
    return 'home';
  };

  const currentTab = getActiveTab();

  const handleTabChange = (tabId: TabId) => {
    navigate(`/${tabId}`);
  };

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center">
      {/* 390x844 mobile viewport frame */}
      <div className="w-full max-w-[390px] h-screen h-[100dvh] flex flex-col bg-bg relative overflow-hidden shadow-2xl">
        {/* Scrollable content area for active screen */}
        <main className="flex-1 overflow-y-auto overscroll-contain flex flex-col min-h-0">
          <Outlet />
        </main>

        {/* TabBar with safe-area padding and center elevated button */}
        <footer className="flex-shrink-0 z-30">
          <TabBar activeTab={currentTab} onTabChange={handleTabChange} />
        </footer>
      </div>
    </div>
  );
};
