import React from 'react';
import { Home, Compass, MapPin, User } from 'lucide-react';

export type TabId = 'home' | 'discover' | 'rihla' | 'trips' | 'profile';

export interface TabItem {
  id: TabId;
  label: string;
  icon: React.ReactNode;
  isCenter?: boolean;
}

export interface TabBarProps {
  activeTab?: TabId;
  onTabChange?: (id: TabId) => void;
  className?: string;
}

const defaultTabs: TabItem[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
  { id: 'discover', label: 'Discover', icon: <Compass className="w-5 h-5" /> },
  {
    id: 'rihla',
    label: 'Rihla',
    icon: (
      <img
        src="/rihla-transparent.svg"
        alt="Rihla"
        className="w-7 h-auto max-h-7 object-contain drop-shadow"
        draggable={false}
      />
    ),
    isCenter: true,
  },
  { id: 'trips', label: 'Trips', icon: <MapPin className="w-5 h-5" /> },
  { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
];

export const TabBar: React.FC<TabBarProps> = ({
  activeTab = 'home',
  onTabChange,
  className = '',
}) => {
  return (
    <nav
      className={`relative flex items-center justify-around w-full bg-sf border-t border-ln px-2 pt-1 pb-[calc(env(safe-area-inset-bottom,8px)+4px)] select-none ${className}`}
      aria-label="Main navigation"
    >
      {defaultTabs.map((tab) => {
        const isActive = activeTab === tab.id;

        if (tab.isCenter) {
          return (
            <div key={tab.id} className="relative flex flex-col items-center justify-center -translate-y-5">
              <button
                type="button"
                onClick={() => onTabChange?.(tab.id)}
                aria-label={tab.label}
                className="w-[50px] h-[50px] rounded-[18px] bg-grad shadow-brand flex items-center justify-center text-white active:scale-95 transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
              >
                {tab.icon}
              </button>
              <span className="text-[10px] font-bold text-ia mt-1 tracking-tight">
                {tab.label}
              </span>
            </div>
          );
        }

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange?.(tab.id)}
            className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] py-1 cursor-pointer transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia rounded-lg ${
              isActive ? 'text-ia' : 'text-t3 hover:text-t2'
            }`}
          >
            <div className="flex items-center justify-center">{tab.icon}</div>
            <span
              className={`text-[10px] font-bold mt-1 tracking-tight ${
                isActive ? 'text-ia' : 'text-t3'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
