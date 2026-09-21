import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Moon,
  Sun,
  Bell,
  Globe,
  Shield,
  LogOut,
  RotateCcw,
  Check,
  AlertTriangle,
  LifeBuoy,
  ChevronRight,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Toggle } from '@/components/ui/Toggle';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useThemeStore } from '@/store/useThemeStore';
import { useSessionStore } from '@/store/useSessionStore';
import { copy } from '@/copy';

export const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useThemeStore();
  const { resetSession } = useSessionStore();

  // Notification toggles
  const [notifFlight, setNotifFlight] = useState(true);
  const [notifFare, setNotifFare] = useState(true);
  const [notifTrip, setNotifTrip] = useState(true);
  const [notifPromo, setNotifPromo] = useState(false);

  // Selected language
  const [selectedLang, setSelectedLang] = useState<'en' | 'ur' | 'ar'>('en');

  // Modal dialog states
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const handleLogout = () => {
    resetSession();
    setShowLogoutModal(false);
    navigate('/', { replace: true });
  };

  const handleResetDemo = () => {
    try {
      localStorage.clear();
    } catch {
      // ignore
    }
    resetSession();
    setShowResetModal(false);
    navigate('/', { replace: true });
    window.location.reload();
  };

  return (
    <div className="flex-1 flex flex-col bg-bg h-full min-h-screen">
      <AppBar
        title={copy.screens.profile.settings.title}
        subtitle={copy.screens.profile.settings.subtitle}
        showBack={true}
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {/* APPEARANCE / THEME TOGGLE */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.screens.profile.settings.themeSection}
          </span>
          <div className="w-full bg-sf border border-ln rounded-[18px] p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-sb flex items-center justify-center text-tx">
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-ia" />
                ) : (
                  <Sun className="w-5 h-5 text-wn" />
                )}
              </div>
              <div>
                <span className="text-[14.5px] font-bold text-tx block">
                  {theme === 'dark'
                    ? copy.screens.profile.settings.themeDark
                    : copy.screens.profile.settings.themeLight}
                </span>
                <span className="text-[11.5px] text-t3 leading-tight">
                  {copy.screens.profile.settings.themeDesc}
                </span>
              </div>
            </div>
            <Toggle
              checked={theme === 'dark'}
              onChange={toggleTheme}
            />
          </div>
        </div>

        {/* NOTIFICATION PREFERENCES */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.screens.profile.settings.notificationsSection}
          </span>
          <div className="w-full bg-sf border border-ln rounded-[18px] p-2 flex flex-col divide-y divide-ln shadow-sm">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-ia" />
                <span className="text-[13.5px] font-semibold text-tx">
                  {copy.screens.profile.settings.notifFlight}
                </span>
              </div>
              <Toggle
                checked={notifFlight}
                onChange={setNotifFlight}
              />
            </div>

            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-aiq" />
                <span className="text-[13.5px] font-semibold text-tx">
                  {copy.screens.profile.settings.notifFare}
                </span>
              </div>
              <Toggle
                checked={notifFare}
                onChange={setNotifFare}
              />
            </div>

            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-soc" />
                <span className="text-[13.5px] font-semibold text-tx">
                  {copy.screens.profile.settings.notifTrip}
                </span>
              </div>
              <Toggle
                checked={notifTrip}
                onChange={setNotifTrip}
              />
            </div>

            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-t3" />
                <span className="text-[13.5px] font-semibold text-tx">
                  {copy.screens.profile.settings.notifPromo}
                </span>
              </div>
              <Toggle
                checked={notifPromo}
                onChange={setNotifPromo}
              />
            </div>
          </div>
        </div>

        {/* LANGUAGE SELECTOR */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.screens.profile.settings.languageSection}
          </span>
          <div className="w-full bg-sf border border-ln rounded-[18px] p-2 flex flex-col divide-y divide-ln shadow-sm">
            {/* English (Active) */}
            <div
              onClick={() => setSelectedLang('en')}
              className="flex items-center justify-between p-3 cursor-pointer hover:bg-sb/50 transition-colors rounded-[12px]"
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-ia" />
                <div>
                  <span className="text-[13.5px] font-bold text-tx block">
                    {copy.screens.profile.settings.langEnglish}
                  </span>
                  <span className="text-[11px] text-t3">Default interface</span>
                </div>
              </div>
              {selectedLang === 'en' && (
                <div className="w-5 h-5 rounded-full bg-ia text-white flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
            </div>

            {/* Urdu (Coming Soon) */}
            <div className="flex items-center justify-between p-3 opacity-60">
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-t3" />
                <div>
                  <span className="text-[13.5px] font-bold text-tx block">
                    {copy.screens.profile.settings.langUrdu}
                  </span>
                  <span className="text-[11px] text-t3">RTL support</span>
                </div>
              </div>
              <Pill variant="neutral" className="text-[9.5px] font-bold">
                {copy.screens.profile.settings.comingSoonBadge}
              </Pill>
            </div>

            {/* Arabic (Coming Soon) */}
            <div className="flex items-center justify-between p-3 opacity-60">
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-t3" />
                <div>
                  <span className="text-[13.5px] font-bold text-tx block">
                    {copy.screens.profile.settings.langArabic}
                  </span>
                  <span className="text-[11px] text-t3">RTL support</span>
                </div>
              </div>
              <Pill variant="neutral" className="text-[9.5px] font-bold">
                {copy.screens.profile.settings.comingSoonBadge}
              </Pill>
            </div>
          </div>
        </div>

        {/* PRIVACY & POLICIES */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.screens.profile.settings.privacySection}
          </span>
          <div className="w-full bg-sf border border-ln rounded-[18px] p-2 flex flex-col divide-y divide-ln shadow-sm">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-t3" />
                <span className="text-[13.5px] font-medium text-tx">
                  {copy.screens.profile.settings.privacyPolicy}
                </span>
              </div>
              <span className="text-[11px] text-t3 font-mono">v1.2</span>
            </div>
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-t3" />
                <span className="text-[13.5px] font-medium text-tx">
                  {copy.screens.profile.settings.termsService}
                </span>
              </div>
              <span className="text-[11px] text-t3 font-mono">v1.0</span>
            </div>
          </div>
        </div>

        {/* HELP & SUPPORT */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.support.title}
          </span>
          <div
            id="settings-support-link"
            onClick={() => navigate('/support')}
            className="w-full bg-sf border border-ln rounded-[18px] p-4 flex items-center justify-between shadow-sm cursor-pointer hover:border-ia/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-sb flex items-center justify-center text-ia">
                <LifeBuoy className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-tx block">
                  {copy.support.faqSectionTitle} & Concierge
                </span>
                <span className="text-[11.5px] text-t3 leading-tight">
                  Search guides, policies, or chat with live dispatch
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-t3 rtl:rotate-180" />
          </div>
        </div>

        {/* DANGER / ACTIONS */}
        <div className="flex flex-col gap-2.5 pt-2">
          <span className="text-[12px] font-bold text-er uppercase tracking-wider">
            {copy.screens.profile.settings.dangerSection}
          </span>

          {/* Log out */}
          <div className="w-full bg-sf border border-ln rounded-[18px] p-4 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[14px] font-bold text-tx block">
                {copy.screens.profile.settings.logoutButton}
              </span>
              <span className="text-[11.5px] text-t3">
                {copy.screens.profile.settings.logoutDesc}
              </span>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowLogoutModal(true)}
              className="text-er border-er/30 hover:bg-er/10"
            >
              <LogOut className="w-3.5 h-3.5 me-1.5" />
              {copy.screens.profile.settings.logoutButton}
            </Button>
          </div>

          {/* Reset Demo State */}
          <div className="w-full bg-sf border border-er/30 rounded-[18px] p-4 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[14px] font-bold text-er block">
                {copy.screens.profile.settings.resetDemoButton}
              </span>
              <span className="text-[11.5px] text-t3">
                {copy.screens.profile.settings.resetDemoDesc}
              </span>
            </div>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setShowResetModal(true)}
            >
              <RotateCcw className="w-3.5 h-3.5 me-1.5" />
              Reset
            </Button>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Confirm Log Out"
      >
        <div className="flex flex-col gap-4">
          <p className="text-[13px] text-t2">
            Are you sure you want to log out? Your active session will be closed and you will return to the welcome splash screen.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <Button
              variant="neutral"
              size="md"
              className="flex-1"
              onClick={() => setShowLogoutModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              className="flex-1"
              onClick={handleLogout}
            >
              Log Out
            </Button>
          </div>
        </div>
      </Modal>

      {/* Reset Demo Confirmation Modal */}
      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset Demo to Fresh State"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 p-3 rounded-[12px] bg-er/10 border border-er/20 text-er">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <p className="text-[12.5px] font-medium leading-snug">
              This will clear all localStorage keys, reset all flight reservations, bookings, documents, and theme preferences to initial prototype defaults.
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <Button
              variant="neutral"
              size="md"
              className="flex-1"
              onClick={() => setShowResetModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="md"
              className="flex-1"
              onClick={handleResetDemo}
            >
              Confirm Reset
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
