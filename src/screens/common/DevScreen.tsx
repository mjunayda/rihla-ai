import React, { useState } from 'react';
import { useThemeStore } from '@/store/useThemeStore';
import { copy } from '@/copy';
import { Link, useNavigate } from 'react-router-dom';
import { useSessionStore } from '@/store/useSessionStore';
import { useBookingStore } from '@/store/bookingStore';
import { useKycStore } from '@/store/useKycStore';
import {
  Sun,
  Moon,
  Sparkles,
  Navigation,
  Check,
  Plane,
  Clock,
  AlertTriangle,
  ShieldCheck,
  Heart,
  MessageSquare,
  ArrowRight,
  Luggage,
  Search,
  Bell,
  MapPin,
  UserCheck,
  Layers,
  Settings,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  Button,
  Pill,
  FilterChip,
  Avatar,
  Card,
  ListRow,
  Input,
  OTPInput,
  Toggle,
  Segmented,
  Stepper,
  AppBar,
  TabBar,
  FAB,
  BottomSheet,
  Modal,
  Toast,
  Skeleton,
  ProgressBar,
  EmptyState,
  KVRow,
  ChatBubble,
  ThinkingDots,
  ChatBar,
  TabId,
} from '@/components/ui';
import {
  FlightCard,
  RouteRail,
  SeatsIndicator,
  ScanFrame,
  VoiceOrb,
  PostCard,
  MasonryTile,
  StoryTray,
  LogoMark,
} from '@/components/domain';
import {
  mockFlights,
  mockPosts,
  mockTrips,
  mockTravellers,
  mockNotifications,
} from '@/mocks';
import { gradientTokenMap } from '@/types';

type MockTab = 'flights' | 'posts' | 'trips' | 'travellers' | 'notifications';

export const DevScreen: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useThemeStore();
  const { onboarded, setOnboarded, resetSession, verified, setVerified } = useSessionStore();
  const {
    state: bookingState,
    demoForcePriceChanged,
    demoForceFailedIssuance,
    setDemoForcePriceChanged,
    setDemoForceFailedIssuance,
    jumpToState,
    resetBooking,
    bookedTrip,
  } = useBookingStore();
  const {
    demoForceCaptureFailure,
    setDemoForceCaptureFailure,
    resetKyc,
  } = useKycStore();
  const [activeMockTab, setActiveMockTab] = useState<MockTab>('flights');

  // Interactive states for domain components preview
  const [selectedFlightId, setSelectedFlightId] = useState<string>('FL-KHI-JED-01');
  const [voiceOrbListening, setVoiceOrbListening] = useState(true);

  const demoStories = [
    { id: '1', name: 'Zara Khan', initials: 'ZK', gradientVariant: 'grad-2' as const, hasUnseen: true },
    { id: '2', name: 'Fatima Ahmed', initials: 'FA', gradientVariant: 'gradient-fuchsia-violet' as const, hasUnseen: true },
    { id: '3', name: 'Imran Tariq', initials: 'IT', gradientVariant: 'gradient-azure-cyan' as const, hasUnseen: false },
    { id: '4', name: 'Sana Malik', initials: 'SM', gradientVariant: 'gradient-indigo-fuchsia' as const, hasUnseen: true },
    { id: '5', name: 'Bilal Asghar', initials: 'BA', gradientVariant: 'gradient-cyan-azure' as const, hasUnseen: false },
  ];

  // Interactive states for primitives preview (Batch 1)
  const [selectedChips, setSelectedChips] = useState<string[]>(['direct', 'baggage']);
  const [otpValue, setOtpValue] = useState('123');
  const [toggleAlerts, setToggleAlerts] = useState(true);
  const [toggleCheckin, setToggleCheckin] = useState(false);
  const [segmentedClass, setSegmentedClass] = useState<'economy' | 'business' | 'first'>('economy');
  const [stepperAdults, setStepperAdults] = useState(2);
  const [selectedCardId, setSelectedCardId] = useState<number>(2);
  const [inputValue, setInputValue] = useState('Muhammad Junaid');

  // Interactive states for primitives preview (Batch 2)
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastState, setToastState] = useState<{
    isOpen: boolean;
    message: string;
    description?: string;
    variant: 'neutral' | 'success' | 'warning' | 'error' | 'ai';
  }>({
    isOpen: false,
    message: '',
    variant: 'success',
  });
  const [fabListening, setFabListening] = useState(true);
  const [chatBarListening, setChatBarListening] = useState(false);
  const [chatInputValue, setChatInputValue] = useState('');
  const [demoActiveTab, setDemoActiveTab] = useState<TabId>('rihla');
  const [isKvFlagged, setIsKvFlagged] = useState(true);

  const toggleChip = (id: string) => {
    setSelectedChips((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const tokenList = [
    { label: '--bg (page)', bgClass: 'bg-bg', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--sf (cards)', bgClass: 'bg-sf', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--rs (raised)', bgClass: 'bg-rs', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--sb (subtle fill)', bgClass: 'bg-sb', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--tx (primary)', bgClass: 'bg-tx', borderClass: 'border-ln', textClass: 'text-bg' },
    { label: '--t2 (secondary)', bgClass: 'bg-t2', borderClass: 'border-ln', textClass: 'text-bg' },
    { label: '--t3 (placeholder)', bgClass: 'bg-t3', borderClass: 'border-ln', textClass: 'text-bg' },
    { label: '--ln (border)', bgClass: 'bg-ln', borderClass: 'border-ls', textClass: 'text-tx' },
    { label: '--ls (strong line)', bgClass: 'bg-ls', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--ia (interactive)', bgClass: 'bg-ia', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--aiq (AI cyan)', bgClass: 'bg-aiq', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--soc (social)', bgClass: 'bg-soc', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--ok (status ok)', bgClass: 'bg-ok', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--wn (warning)', bgClass: 'bg-wn', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--er (error)', bgClass: 'bg-er', borderClass: 'border-ln', textClass: 'text-sf' },
  ];

  // Helper preview container rendering Light and Dark simultaneously
  const Preview: React.FC<{
    title: string;
    subtitle?: string;
    children: React.ReactNode;
  }> = ({ title, subtitle, children }) => (
    <div className="flex flex-col gap-2 rounded-[18px] border border-ln p-3.5 bg-sf">
      <div className="flex items-center justify-between border-b border-ln pb-2">
        <h3 className="text-xs font-bold text-tx uppercase tracking-wider">{title}</h3>
        {subtitle && <span className="text-[11px] text-t3">{subtitle}</span>}
      </div>
      <div className="grid grid-cols-1 gap-2.5">
        {/* Light preview */}
        <div className="light rounded-[14px] bg-bg text-tx border border-ln p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between border-b border-ln pb-1.5">
            <span className="text-[10px] font-bold text-t2 tracking-wider uppercase">
              {copy.primitives.lightPreview}
            </span>
            <span className="font-mono text-[9.5px] text-t3">light tokens</span>
          </div>
          <div className="flex flex-col gap-2">{children}</div>
        </div>

        {/* Dark preview */}
        <div className="dark rounded-[14px] bg-bg text-tx border border-ln p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between border-b border-ln pb-1.5">
            <span className="text-[10px] font-bold text-t2 tracking-wider uppercase">
              {copy.primitives.darkPreview}
            </span>
            <span className="font-mono text-[9.5px] text-t3">dark tokens</span>
          </div>
          <div className="flex flex-col gap-2">{children}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg text-tx p-4 pb-12 flex flex-col gap-6 max-w-[390px] mx-auto">
      {/* Header bar */}
      <header className="flex items-center justify-between border-b border-ln pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-tajawal text-xl font-bold text-ia">{copy.app.arabicMark}</span>
            <h1 className="text-lg font-extrabold tracking-tight">{copy.screens.dev.title}</h1>
          </div>
          <p className="text-xs text-t2 mt-1">{copy.screens.dev.subtitle}</p>
        </div>

        {/* Theme Toggle Button */}
        <button
          id="theme-toggle-btn"
          type="button"
          onClick={toggleTheme}
          aria-label={copy.screens.dev.themeToggle}
          className="min-h-[38px] min-w-[38px] px-3 py-2 rounded-xl bg-sb border border-ln text-tx hover:border-ia transition-colors flex items-center gap-2 cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-4 h-4 text-wn" />
              <span className="text-xs font-bold">{copy.screens.dev.light}</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-ia" />
              <span className="text-xs font-bold">{copy.screens.dev.dark}</span>
            </>
          )}
        </button>
      </header>

      {/* Theme Status Card */}
      <section className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-ia" />
            <span className="text-xs font-bold text-t2 uppercase tracking-wider">
              {copy.screens.dev.currentTheme}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-ok-bg text-ok">
            <Check className="w-3.5 h-3.5" />
            {theme.toUpperCase()} MODE
          </span>
        </div>
        <p className="text-xs text-t3">
          Toggling flips the <code className="font-mono text-ia">.dark</code> class on{' '}
          <code className="font-mono text-ia">&lt;html&gt;</code> and updates all semantic CSS tokens
          instantly.
        </p>
      </section>

      {/* Session Store & App Shell Navigation Controls */}
      <section className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-ia" />
            <span className="text-xs font-bold text-t2 uppercase tracking-wider">
              {copy.screens.dev.sessionStatus}
            </span>
          </div>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
              onboarded ? 'bg-ok-bg text-ok' : 'bg-wn-bg text-wn'
            }`}
          >
            {copy.screens.dev.onboardedStatus} {onboarded ? copy.screens.dev.yes : copy.screens.dev.no}
          </span>
        </div>

        {/* Action Buttons: Skip Onboarding & Reset */}
        <div className="flex flex-col gap-2 pt-1">
          <Button
            id="skip-onboarding-btn"
            variant="primary"
            size="md"
            onClick={() => {
              setOnboarded(true);
              navigate('/home');
            }}
            className="w-full"
          >
            <ArrowRight className="w-4 h-4 me-2" />
            {copy.screens.dev.skipOnboarding}
          </Button>

          <Button
            id="reset-session-btn"
            variant="neutral"
            size="sm"
            onClick={() => {
              resetSession();
              navigate('/');
            }}
            className="w-full"
          >
            {copy.screens.dev.resetSession}
          </Button>
        </div>

        {/* KYC Verified Flag Toggle (SPEC §6 Flow G / Requirement 8) */}
        <div className="border-t border-ln pt-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-ia" />
              <span className="text-xs font-bold text-t2">KYC Verified Flag</span>
            </div>
            <span
              id="dev-verified-status-badge"
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                verified ? 'bg-ok-bg text-ok' : 'bg-er-bg text-er'
              }`}
            >
              {verified ? 'VERIFIED (true)' : 'UNVERIFIED (false)'}
            </span>
          </div>
          <p className="text-[11.5px] text-t3">
            Gates &ldquo;Request to join&rdquo; vs KYC teaser in Connected Travel trip detail.
          </p>
          <Button
            id="toggle-verified-flag-btn"
            variant={verified ? 'neutral' : 'primary'}
            size="sm"
            onClick={() => setVerified(!verified)}
            className="w-full"
          >
            {verified ? 'Switch to Unverified (Test KYC Teaser)' : 'Switch to Verified (Test Request to Join)'}
          </Button>
        </div>

        {/* Tab route links */}
        <div className="border-t border-ln pt-2.5 flex flex-col gap-1.5">
          <span className="text-[11px] font-bold text-t3 uppercase tracking-wider">
            {copy.screens.dev.tabsNavTitle}
          </span>
          <div className="grid grid-cols-5 gap-1.5 text-center">
            <Link
              to="/home"
              className="py-1.5 px-1 rounded-lg bg-sb text-[11px] font-bold text-tx hover:text-ia hover:bg-ln transition-colors"
            >
              {copy.nav.home}
            </Link>
            <Link
              to="/discover"
              className="py-1.5 px-1 rounded-lg bg-sb text-[11px] font-bold text-tx hover:text-ia hover:bg-ln transition-colors"
            >
              {copy.nav.discover}
            </Link>
            <Link
              to="/rihla"
              className="py-1.5 px-1 rounded-lg bg-sb text-[11px] font-bold text-tx hover:text-ia hover:bg-ln transition-colors"
            >
              {copy.nav.rihla}
            </Link>
            <Link
              to="/trips"
              className="py-1.5 px-1 rounded-lg bg-sb text-[11px] font-bold text-tx hover:text-ia hover:bg-ln transition-colors"
            >
              {copy.nav.trips}
            </Link>
            <Link
              to="/profile"
              className="py-1.5 px-1 rounded-lg bg-sb text-[11px] font-bold text-tx hover:text-ia hover:bg-ln transition-colors"
            >
              {copy.nav.profile}
            </Link>
          </div>
        </div>
      </section>

      {/* DEMO CONTROLS PANEL (SPEC §6 Flow E steps 9–13 / Requirement 7) */}
      <section className="bg-sf border-2 border-ia/30 rounded-[18px] p-4 flex flex-col gap-3.5 shadow-sm">
        <div className="flex items-center justify-between border-b border-ln pb-2.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-ia" />
            <h2 className="text-sm font-bold text-tx">
              {copy.screens.dev.demoControls.title}
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            {bookedTrip && (
              <span className="text-[10px] font-mono font-bold text-ok bg-ok-bg px-2 py-0.5 rounded-full">
                TRIP: {bookedTrip.pnr}
              </span>
            )}
            <Pill variant="brand" className="text-[10px] font-bold uppercase font-mono">
              {bookingState}
            </Pill>
          </div>
        </div>

        <p className="text-xs text-t2 leading-relaxed">
          {copy.screens.dev.demoControls.subtitle}
        </p>

        {/* Forced Paths Toggles */}
        <div className="flex flex-col gap-2">
          {/* 1. Force Price-Changed */}
          <button
            id="force-price-changed-btn"
            type="button"
            onClick={() => setDemoForcePriceChanged(!demoForcePriceChanged)}
            className={`w-full p-3 rounded-[14px] border flex items-center justify-between text-start transition-all cursor-pointer ${
              demoForcePriceChanged
                ? 'bg-wn/10 border-wn text-tx'
                : 'bg-sb border-ln text-t2 hover:border-ls'
            }`}
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[12.5px] font-bold text-tx">
                {copy.screens.dev.demoControls.forcePriceChanged}
              </span>
              <span className="text-[11px] text-t3">
                {copy.screens.dev.demoControls.forcePriceChangedDesc}
              </span>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-extrabold ${
                demoForcePriceChanged
                  ? 'bg-wn text-white shadow-sm'
                  : 'bg-ln text-t3'
              }`}
            >
              {demoForcePriceChanged ? 'FORCED ON' : 'OFF'}
            </span>
          </button>

          {/* 2. Force Failed-Issuance */}
          <button
            id="force-failed-issuance-btn"
            type="button"
            onClick={() => setDemoForceFailedIssuance(!demoForceFailedIssuance)}
            className={`w-full p-3 rounded-[14px] border flex items-center justify-between text-start transition-all cursor-pointer ${
              demoForceFailedIssuance
                ? 'bg-er/10 border-er text-tx'
                : 'bg-sb border-ln text-t2 hover:border-ls'
            }`}
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[12.5px] font-bold text-tx">
                {copy.screens.dev.demoControls.forceFailedIssuance}
              </span>
              <span className="text-[11px] text-t3">
                {copy.screens.dev.demoControls.forceFailedIssuanceDesc}
              </span>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-extrabold ${
                demoForceFailedIssuance
                  ? 'bg-er text-white shadow-sm'
                  : 'bg-ln text-t3'
              }`}
            >
              {demoForceFailedIssuance ? 'FORCED ON' : 'OFF'}
            </span>
          </button>

          {/* 3. Force KYC Capture Failure (SPEC §6 Flow B) */}
          <button
            id="force-kyc-failure-btn"
            type="button"
            onClick={() => setDemoForceCaptureFailure(!demoForceCaptureFailure)}
            className={`w-full p-3 rounded-[14px] border flex items-center justify-between text-start transition-all cursor-pointer ${
              demoForceCaptureFailure
                ? 'bg-er/10 border-er text-tx'
                : 'bg-sb border-ln text-t2 hover:border-ls'
            }`}
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[12.5px] font-bold text-tx">
                {copy.screens.dev.demoControls.forceKycFailure}
              </span>
              <span className="text-[11px] text-t3">
                {copy.screens.dev.demoControls.forceKycFailureDesc}
              </span>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-extrabold ${
                demoForceCaptureFailure
                  ? 'bg-er text-white shadow-sm'
                  : 'bg-ln text-t3'
              }`}
            >
              {demoForceCaptureFailure ? 'FORCED ON' : 'OFF'}
            </span>
          </button>
        </div>

        {/* Quick Jump Buttons */}
        <div className="flex flex-col gap-1.5 pt-1 border-t border-ln">
          <span className="text-[11px] font-bold text-t3 uppercase tracking-wider">
            {copy.screens.dev.demoControls.jumpTitle}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <Button
              id="jump-repricing-btn"
              variant="secondary"
              size="sm"
              onClick={() => {
                jumpToState('repricing');
                navigate('/rihla');
              }}
              className="text-[11px] text-tx"
            >
              {copy.screens.dev.demoControls.jumpRepricing}
            </Button>

            <Button
              id="jump-price-changed-btn"
              variant="secondary"
              size="sm"
              onClick={() => {
                setDemoForcePriceChanged(true);
                jumpToState('repricing', { isPriceChangedOpen: true });
                navigate('/rihla');
              }}
              className="text-[11px] text-tx"
            >
              {copy.screens.dev.demoControls.jumpPriceChanged}
            </Button>

            <Button
              id="jump-payment-btn"
              variant="secondary"
              size="sm"
              onClick={() => {
                jumpToState('payment');
                navigate('/rihla');
              }}
              className="text-[11px] text-tx"
            >
              {copy.screens.dev.demoControls.jumpPayment}
            </Button>

            <Button
              id="jump-issuing-btn"
              variant="secondary"
              size="sm"
              onClick={() => {
                jumpToState('issuing');
                navigate('/rihla');
              }}
              className="text-[11px] text-tx"
            >
              {copy.screens.dev.demoControls.jumpIssuing}
            </Button>

            <Button
              id="jump-success-btn"
              variant="secondary"
              size="sm"
              onClick={() => {
                jumpToState('confirmed');
                navigate('/rihla');
              }}
              className="text-[11px] text-ok border-ok/40 hover:border-ok"
            >
              {copy.screens.dev.demoControls.jumpSuccess}
            </Button>

            <Button
              id="jump-failure-btn"
              variant="secondary"
              size="sm"
              onClick={() => {
                jumpToState('failed');
                navigate('/rihla');
              }}
              className="text-[11px] text-er border-er/40 hover:border-er"
            >
              {copy.screens.dev.demoControls.jumpFailure}
            </Button>

            {/* KYC Flow Jumps */}
            <Button
              id="jump-kyc-start-btn"
              variant="secondary"
              size="sm"
              onClick={() => {
                resetKyc();
                navigate('/kyc');
              }}
              className="text-[11px] text-ia border-ia/40 hover:border-ia"
            >
              {copy.screens.dev.demoControls.jumpKyc}
            </Button>

            <Button
              id="jump-kyc-failed-btn"
              variant="secondary"
              size="sm"
              onClick={() => {
                setDemoForceCaptureFailure(true);
                navigate('/kyc?step=failed');
              }}
              className="text-[11px] text-er border-er/30"
            >
              KYC: Capture Failed
            </Button>

            <Button
              id="jump-kyc-liveness-btn"
              variant="secondary"
              size="sm"
              onClick={() => navigate('/kyc?step=liveness')}
              className="text-[11px] text-aiq border-aiq/30"
            >
              KYC: Liveness Check
            </Button>

            <Button
              id="jump-kyc-review-btn"
              variant="secondary"
              size="sm"
              onClick={() => navigate('/kyc?step=review')}
              className="text-[11px] text-wn border-wn/30"
            >
              KYC: Review Extracted
            </Button>

            <Button
              id="jump-kyc-approved-btn"
              variant="secondary"
              size="sm"
              onClick={() => navigate('/kyc?step=approved')}
              className="text-[11px] text-ok border-ok/40"
            >
              KYC: Tier 2 Approved
            </Button>
          </div>
        </div>

        {/* Reset Booking State */}
        <div className="pt-1">
          <Button
            id="reset-booking-store-btn"
            variant="neutral"
            size="sm"
            onClick={resetBooking}
            className="w-full flex items-center justify-center gap-2 text-t2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{copy.screens.dev.demoControls.resetBooking}</span>
          </Button>
        </div>
      </section>

      {/* UI PRIMITIVES BATCH 1 (SPEC §5) */}
      <section className="flex flex-col gap-4">

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-tx">{copy.primitives.sectionTitle}</h2>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-sb text-t2 font-semibold">
              SPEC §5
            </span>
          </div>
          <p className="text-xs text-t3">{copy.primitives.sectionSubtitle}</p>
        </div>

        {/* 1. BUTTON */}
        <Preview
          title={copy.primitives.button.title}
          subtitle="sm 38 / md 48 / lg 56 · Primary gradient + shadow · Focus visible rings"
        >
          {/* Full width LG */}
          <Button variant="primary" size="lg" fullWidth>
            {copy.primitives.button.primaryLg}
          </Button>

          {/* MD variants */}
          <div className="grid grid-cols-1 gap-2">
            <Button
              variant="primary"
              size="md"
              leftIcon={<Plane className="w-4 h-4" />}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {copy.primitives.button.primaryMd}
            </Button>
            <Button variant="secondary" size="md">
              {copy.primitives.button.secondary}
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="neutral" size="md">
                {copy.primitives.button.neutral}
              </Button>
              <Button variant="danger" size="md">
                {copy.primitives.button.danger}
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="ghost" size="md">
                {copy.primitives.button.ghost}
              </Button>
              <Button variant="primary" size="md" loading>
                {copy.primitives.button.loading}
              </Button>
            </div>
          </div>

          {/* SM + Disabled */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <Button variant="primary" size="sm">
              {copy.primitives.button.primarySm}
            </Button>
            <Button variant="neutral" size="sm" disabled>
              {copy.primitives.button.disabled}
            </Button>
          </div>
        </Preview>

        {/* 2. PILL */}
        <Preview
          title={copy.primitives.pill.title}
          subtitle="10.5px/700 · r99 · tinted bg ~16% + matching text"
        >
          <div className="flex flex-wrap gap-1.5 items-center">
            <Pill variant="neutral">{copy.primitives.pill.neutral}</Pill>
            <Pill variant="brand">{copy.primitives.pill.brand}</Pill>
            <Pill variant="ai">{copy.primitives.pill.ai}</Pill>
            <Pill variant="success" icon={<Check className="w-3 h-3" />}>
              {copy.primitives.pill.success}
            </Pill>
            <Pill variant="warning">{copy.primitives.pill.warning}</Pill>
            <Pill variant="error">{copy.primitives.pill.error}</Pill>
            <Pill variant="social">{copy.primitives.pill.social}</Pill>
          </div>
        </Preview>

        {/* 3. FILTER CHIP */}
        <Preview
          title={copy.primitives.filterChip.title}
          subtitle="11.5px/600 · 7×12 pad · interactive toggle + selected state"
        >
          <div className="flex flex-wrap gap-2 items-center">
            <FilterChip
              selected={selectedChips.includes('direct')}
              onClick={() => toggleChip('direct')}
            >
              {copy.primitives.filterChip.direct}
            </FilterChip>
            <FilterChip
              selected={selectedChips.includes('budget')}
              onClick={() => toggleChip('budget')}
            >
              {copy.primitives.filterChip.budget}
            </FilterChip>
            <FilterChip
              selected={selectedChips.includes('flexible')}
              onClick={() => toggleChip('flexible')}
            >
              {copy.primitives.filterChip.flexible}
            </FilterChip>
            <FilterChip
              selected={selectedChips.includes('baggage')}
              onClick={() => toggleChip('baggage')}
            >
              {copy.primitives.filterChip.baggage}
            </FilterChip>
          </div>
        </Preview>

        {/* 4. AVATAR */}
        <Preview
          title={copy.primitives.avatar.title}
          subtitle="24/32/40/56/78 · r50% · gradient fills · white 800 initials · story rings"
        >
          {/* Sizes */}
          <div className="flex items-end justify-between gap-2 pb-2 border-b border-ln">
            <div className="flex flex-col items-center gap-1">
              <Avatar size={24} initials="MJ" gradient="azure-cyan" />
              <span className="font-mono text-[9px] text-t3">24</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Avatar size={32} initials="FA" gradient="fuchsia-violet" />
              <span className="font-mono text-[9px] text-t3">32</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Avatar size={40} initials="ZK" gradient="grad-2" />
              <span className="font-mono text-[9px] text-t3">40</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Avatar size={56} initials="AS" gradient="indigo-fuchsia" />
              <span className="font-mono text-[9px] text-t3">56</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Avatar size={78} initials="RA" gradient="cyan-azure" />
              <span className="font-mono text-[9px] text-t3">78</span>
            </div>
          </div>

          {/* Rings & Gradients */}
          <div className="flex items-center justify-around gap-2 pt-1">
            <div className="flex flex-col items-center gap-1">
              <Avatar size={40} initials="NS" storyRing="unseen" gradient="fuchsia-violet" />
              <span className="text-[10px] text-soc font-bold">
                {copy.primitives.avatar.unseenStory}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Avatar size={40} initials="VW" storyRing="seen" gradient="grad-2" />
              <span className="text-[10px] text-t2 font-medium">
                {copy.primitives.avatar.seenStory}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Avatar size={40} initials="ST" storyRing="none" gradient="azure-cyan" />
              <span className="text-[10px] text-t3">
                {copy.primitives.avatar.noStory}
              </span>
            </div>
          </div>
        </Preview>

        {/* 5. CARD */}
        <Preview
          title={copy.primitives.card.title}
          subtitle="--sf fill · 1px --ln · r18 · Selected = accent border + 2px ring"
        >
          <div className="grid grid-cols-1 gap-2.5">
            <Card
              selected={selectedCardId === 1}
              onClick={() => setSelectedCardId(1)}
              className="flex items-start justify-between gap-3"
            >
              <div>
                <h4 className="text-sm font-bold text-tx leading-tight">
                  {copy.primitives.card.standardTitle}
                </h4>
                <p className="text-xs text-t2 mt-1">{copy.primitives.card.standardDesc}</p>
              </div>
              {selectedCardId === 1 && (
                <Pill variant="brand">{copy.primitives.card.selectedBadge}</Pill>
              )}
            </Card>

            <Card
              selected={selectedCardId === 2}
              onClick={() => setSelectedCardId(2)}
              className="flex items-start justify-between gap-3"
            >
              <div>
                <h4 className="text-sm font-bold text-tx leading-tight">
                  {copy.primitives.card.selectedTitle}
                </h4>
                <p className="text-xs text-t2 mt-1">{copy.primitives.card.selectedDesc}</p>
              </div>
              {selectedCardId === 2 && (
                <Pill variant="brand">{copy.primitives.card.selectedBadge}</Pill>
              )}
            </Card>
          </div>
        </Preview>

        {/* 6. LIST ROW */}
        <Preview
          title={copy.primitives.listRow.title}
          subtitle="34px icon tile (r11, --sb) · title/caption · chevron · --ln divider"
        >
          <div className="flex flex-col">
            <ListRow
              icon={<ShieldCheck className="w-4 h-4 text-ia" />}
              title={copy.primitives.listRow.row1Title}
              caption={copy.primitives.listRow.row1Caption}
              showChevron
              hasDivider
            />
            <ListRow
              icon={<Plane className="w-4 h-4 text-ia" />}
              title={copy.primitives.listRow.row2Title}
              caption={copy.primitives.listRow.row2Caption}
              actionSlot={<Pill variant="brand">ACTIVE</Pill>}
              showChevron={false}
              hasDivider
            />
            <ListRow
              icon={<Bell className="w-4 h-4 text-ia" />}
              title={copy.primitives.listRow.row3Title}
              caption={copy.primitives.listRow.row3Caption}
              actionSlot={
                <Toggle checked={toggleAlerts} onChange={setToggleAlerts} />
              }
              showChevron={false}
              hasDivider={false}
            />
          </div>
        </Preview>

        {/* 7. INPUT */}
        <Preview
          title={copy.primitives.input.title}
          subtitle="52px · r14 · 1.5px border · label 12.5/600 · helper 11.5 · focus & error states"
        >
          <div className="flex flex-col gap-3">
            <Input
              label={copy.primitives.input.defaultLabel}
              placeholder={copy.primitives.input.defaultPlaceholder}
              helperText={copy.primitives.input.defaultHelper}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />

            <Input
              label={copy.primitives.input.focusedLabel}
              defaultValue={copy.primitives.input.focusedPlaceholder}
              leftAdornment={<Search className="w-4 h-4 text-t3" />}
            />

            <Input
              label={copy.primitives.input.errorLabel}
              defaultValue={copy.primitives.input.errorPlaceholder}
              errorMessage={copy.primitives.input.errorMessage}
            />

            <Input
              label={copy.primitives.input.disabledLabel}
              defaultValue={copy.primitives.input.disabledValue}
              helperText={copy.primitives.input.disabledHelper}
              disabled
            />
          </div>
        </Preview>

        {/* 8. OTP INPUT */}
        <Preview
          title={copy.primitives.otp.title}
          subtitle="6 boxes 40×52 · r12 · mono 19/800 · focused accent border + ring"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-semibold text-t2">
                {copy.primitives.otp.label}
              </span>
              <OTPInput
                value={otpValue}
                onChange={setOtpValue}
              />
              <span className="text-[11.5px] text-t3 text-center">
                {copy.primitives.otp.helper}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 pt-2 border-t border-ln">
              <span className="text-[11px] font-bold text-er uppercase">Error State (Simulated)</span>
              <OTPInput
                value="999000"
                onChange={() => {}}
                hasError
              />
              <span className="text-[11.5px] text-er font-medium text-center">
                {copy.primitives.otp.errorHelper}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 pt-2 border-t border-ln">
              <span className="text-[11px] font-bold text-t3 uppercase">Disabled State</span>
              <OTPInput
                value="123456"
                onChange={() => {}}
                disabled
              />
            </div>
          </div>
        </Preview>

        {/* 9. TOGGLE */}
        <Preview
          title={copy.primitives.toggle.title}
          subtitle="42×25 track · 20px knob · On = grad-2 · Accessible switch role"
        >
          <div className="flex flex-col gap-2.5">
            <Toggle
              checked={toggleAlerts}
              onChange={setToggleAlerts}
              label={copy.primitives.toggle.notificationsLabel}
            />
            <Toggle
              checked={toggleCheckin}
              onChange={setToggleCheckin}
              label={copy.primitives.toggle.autoCheckinLabel}
            />
            <Toggle
              checked={false}
              onChange={() => {}}
              disabled
              label={copy.primitives.toggle.disabledLabel}
            />
          </div>
        </Preview>

        {/* 10. SEGMENTED CONTROL */}
        <Preview
          title={copy.primitives.segmented.title}
          subtitle="--sb track r12 · Active = --sf fill + soft shadow 700"
        >
          <Segmented
            value={segmentedClass}
            onChange={(val) => setSegmentedClass(val as 'economy' | 'business' | 'first')}
            options={[
              { value: 'economy', label: copy.primitives.segmented.economy },
              { value: 'business', label: copy.primitives.segmented.business },
              { value: 'first', label: copy.primitives.segmented.first },
            ]}
          />
        </Preview>

        {/* 11. STEPPER */}
        <Preview
          title={copy.primitives.stepper.title}
          subtitle="Bordered pill · − / count(800, tabular) / + · Min touch targets ≥ 34px"
        >
          <div className="flex flex-col gap-3">
            {/* Interactive */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-tx">
                {copy.primitives.stepper.adultsLabel}
              </span>
              <Stepper
                value={stepperAdults}
                onChange={setStepperAdults}
                min={1}
                max={9}
              />
            </div>

            {/* Min bound reached */}
            <div className="flex items-center justify-between border-t border-ln pt-2">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-t2">
                  {copy.primitives.stepper.roomsLabel} (Min bound = 0)
                </span>
                <span className="text-[10.5px] text-t3">Minus button disabled</span>
              </div>
              <Stepper
                value={0}
                onChange={() => {}}
                min={0}
                max={5}
              />
            </div>

            {/* Max bound reached */}
            <div className="flex items-center justify-between border-t border-ln pt-2">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-t2">
                  Max capacity (Max bound = 9)
                </span>
                <span className="text-[10.5px] text-t3">Plus button disabled</span>
              </div>
              <Stepper
                value={9}
                onChange={() => {}}
                min={1}
                max={9}
              />
            </div>
          </div>
        </Preview>
      </section>

      {/* UI PRIMITIVES BATCH 2 (SPEC §5) */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-tx">{copy.primitives.batch2SectionTitle}</h2>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-sb text-t2 font-semibold">
              SPEC §5 Batch 2
            </span>
          </div>
          <p className="text-xs text-t3">{copy.primitives.batch2SectionSubtitle}</p>
        </div>

        {/* Interactive Overlays Controller Card */}
        <div className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-tx uppercase tracking-wider">
              Interactive Overlay Controls
            </h3>
            <span className="font-mono text-[10.5px] text-ia font-semibold">Acceptance Tests</span>
          </div>
          <p className="text-xs text-t2">
            Tap the buttons below to open and dismiss the live components on the screen.
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Button
              id="dev-open-sheet-btn"
              variant="primary"
              size="md"
              onClick={() => setIsBottomSheetOpen(true)}
              leftIcon={<Layers className="w-4 h-4" />}
            >
              {copy.primitives.bottomSheet.trigger}
            </Button>
            <Button
              id="dev-open-modal-btn"
              variant="secondary"
              size="md"
              onClick={() => setIsModalOpen(true)}
              leftIcon={<AlertTriangle className="w-4 h-4" />}
            >
              {copy.primitives.modal.trigger}
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button
                id="dev-trigger-toast-success-btn"
                variant="neutral"
                size="md"
                onClick={() =>
                  setToastState({
                    isOpen: true,
                    message: copy.primitives.toast.successMsg,
                    description: copy.primitives.toast.successDesc,
                    variant: 'success',
                  })
                }
              >
                {copy.primitives.toast.triggerSuccess}
              </Button>
              <Button
                id="dev-trigger-toast-warning-btn"
                variant="neutral"
                size="md"
                onClick={() =>
                  setToastState({
                    isOpen: true,
                    message: copy.primitives.toast.warningMsg,
                    description: copy.primitives.toast.warningDesc,
                    variant: 'warning',
                  })
                }
              >
                {copy.primitives.toast.triggerWarning}
              </Button>
            </div>
          </div>
        </div>

        {/* 1. APP BAR */}
        <Preview
          title={copy.primitives.appBar.title}
          subtitle="Back circle 32px · Title 16/800 · Actions w/ notification dot"
        >
          <div className="flex flex-col gap-3">
            <AppBar
              title={copy.primitives.appBar.sampleTitle}
              subtitle={copy.primitives.appBar.sampleSubtitle}
              onBack={() => {}}
              actions={[
                {
                  id: 'bell',
                  icon: <Bell className="w-4 h-4" />,
                  label: copy.primitives.appBar.notificationsLabel,
                  hasNotification: true,
                  onClick: () => {},
                },
                {
                  id: 'settings',
                  icon: <Settings className="w-4 h-4" />,
                  label: copy.primitives.appBar.settingsLabel,
                  hasNotification: false,
                  onClick: () => {},
                },
              ]}
            />
            <AppBar
              title="Identity Verification"
              showBack={true}
              onBack={() => {}}
            />
          </div>
        </Preview>

        {/* 2. TAB BAR */}
        <Preview
          title={copy.primitives.tabBar.title}
          subtitle={copy.primitives.tabBar.subtitle}
        >
          <div className="flex flex-col gap-2">
            <TabBar
              activeTab={demoActiveTab}
              onTabChange={(id) => setDemoActiveTab(id)}
            />
            <div className="text-center">
              <span className="text-[11px] font-mono text-t3">
                Selected tab:{' '}
                <strong className="text-ia uppercase">{demoActiveTab}</strong>
              </span>
            </div>
          </div>
        </Preview>

        {/* 3. FAB */}
        <Preview
          title={copy.primitives.fab.title}
          subtitle="54px circle · --grad fill · Listening variant w/ 2 cyan pulse rings"
        >
          <div className="flex flex-col gap-3 items-center">
            <div className="flex items-center justify-around w-full py-4">
              <div className="flex flex-col items-center gap-2">
                <FAB />
                <span className="text-[11px] font-semibold text-t2">
                  {copy.primitives.fab.defaultLabel}
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <FAB listening={fabListening} />
                <span className="text-[11px] font-semibold text-t2">
                  {copy.primitives.fab.listeningLabel}
                </span>
              </div>
            </div>
            <Button
              variant="neutral"
              size="sm"
              onClick={() => setFabListening(!fabListening)}
            >
              {copy.primitives.fab.toggleListening} ({fabListening ? 'Active' : 'Off'})
            </Button>
          </div>
        </Preview>

        {/* 4. BOTTOM SHEET (INLINE PREVIEW) */}
        <Preview
          title={copy.primitives.bottomSheet.title}
          subtitle="r24 top · 34×4 grab handle · Scrim + 3px blur · Closes on scrim tap"
        >
          <div className="flex flex-col gap-3">
            {/* Inline mockup showing top radius & grab handle */}
            <div className="bg-sf border border-ln rounded-t-[24px] pt-3 pb-4 px-4 flex flex-col gap-2">
              <div className="w-[34px] h-[4px] rounded-full bg-ls mx-auto mb-1" />
              <div className="flex items-center justify-between border-b border-ln pb-2">
                <h4 className="text-[16px] font-extrabold text-tx">
                  {copy.primitives.bottomSheet.sheetTitle}
                </h4>
                <Pill variant="ai">LIVE PREVIEW</Pill>
              </div>
              <p className="text-[13px] text-t2 leading-relaxed">
                {copy.primitives.bottomSheet.sheetBody}
              </p>
              <div className="pt-2">
                <Button variant="primary" size="md" fullWidth onClick={() => setIsBottomSheetOpen(true)}>
                  {copy.primitives.bottomSheet.trigger}
                </Button>
              </div>
            </div>
          </div>
        </Preview>

        {/* 5. MODAL (INLINE PREVIEW) */}
        <Preview
          title={copy.primitives.modal.title}
          subtitle="r20 centered · Backdrop 50% · 1px --ln border"
        >
          <div className="flex flex-col gap-3">
            {/* Inline mockup showing r20 container */}
            <div className="bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-[18px] font-extrabold text-tx">
                    {copy.primitives.modal.modalTitle}
                  </h4>
                  <p className="text-[13px] text-t2 mt-1">
                    {copy.primitives.modal.modalDesc}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-ln">
                <Button variant="ghost" size="sm">
                  {copy.primitives.modal.cancel}
                </Button>
                <Button variant="danger" size="sm">
                  {copy.primitives.modal.confirm}
                </Button>
              </div>
            </div>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={() => setIsModalOpen(true)}
            >
              {copy.primitives.modal.trigger}
            </Button>
          </div>
        </Preview>

        {/* 6. TOAST (INLINE PREVIEWS) */}
        <Preview
          title={copy.primitives.toast.title}
          subtitle="--rs surface · --ln border · r14 · Top-anchored · 3s auto-dismiss"
        >
          <div className="flex flex-col gap-2.5">
            {/* Static mockup toasts */}
            <div className="bg-rs border border-ln rounded-[14px] p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-ok flex-shrink-0" />
                <div>
                  <p className="text-[13.5px] font-bold text-tx leading-tight">
                    {copy.primitives.toast.successMsg}
                  </p>
                  <p className="text-[11.5px] text-t2 mt-0.5">
                    {copy.primitives.toast.successDesc}
                  </p>
                </div>
              </div>
              <Pill variant="success">SUCCESS</Pill>
            </div>

            <div className="bg-rs border border-ln rounded-[14px] p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-wn flex-shrink-0" />
                <div>
                  <p className="text-[13.5px] font-bold text-tx leading-tight">
                    {copy.primitives.toast.warningMsg}
                  </p>
                  <p className="text-[11.5px] text-t2 mt-0.5">
                    {copy.primitives.toast.warningDesc}
                  </p>
                </div>
              </div>
              <Pill variant="warning">WARNING</Pill>
            </div>

            <div className="flex gap-2 pt-1">
              <Button
                variant="neutral"
                size="sm"
                className="flex-1"
                onClick={() =>
                  setToastState({
                    isOpen: true,
                    message: copy.primitives.toast.successMsg,
                    description: copy.primitives.toast.successDesc,
                    variant: 'success',
                  })
                }
              >
                {copy.primitives.toast.triggerSuccess}
              </Button>
              <Button
                variant="neutral"
                size="sm"
                className="flex-1"
                onClick={() =>
                  setToastState({
                    isOpen: true,
                    message: copy.primitives.toast.warningMsg,
                    description: copy.primitives.toast.warningDesc,
                    variant: 'warning',
                  })
                }
              >
                {copy.primitives.toast.triggerWarning}
              </Button>
            </div>
          </div>
        </Preview>

        {/* 7. SKELETON */}
        <Preview
          title={copy.primitives.skeleton.title}
          subtitle="Shimmer sweep 1.4s (--sb → --ln → --sb)"
        >
          <div className="flex flex-col gap-3">
            {/* Card placeholder */}
            <div className="p-3 bg-sf border border-ln rounded-[18px] flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <Skeleton variant="circular" width={40} height={40} />
                <div className="flex-1 flex flex-col gap-1.5">
                  <Skeleton variant="text" width="60%" height={14} />
                  <Skeleton variant="text" width="40%" height={11} />
                </div>
              </div>
              <Skeleton variant="rectangular" height={52} />
              <div className="flex justify-between items-center pt-1">
                <Skeleton variant="text" width="30%" height={12} />
                <Skeleton variant="rectangular" width={80} height={28} />
              </div>
            </div>

            {/* Simple text lines */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold text-t3 uppercase">
                {copy.primitives.skeleton.textLabel}
              </span>
              <Skeleton variant="text" height={16} />
              <Skeleton variant="text" width="85%" height={16} />
              <Skeleton variant="text" width="55%" height={16} />
            </div>
          </div>
        </Preview>

        {/* 8. PROGRESS BAR */}
        <Preview
          title={copy.primitives.progressBar.title}
          subtitle="4px track --ln · --grad fill · Tabular mono numbers"
        >
          <div className="flex flex-col gap-3">
            <ProgressBar
              value={40}
              label={copy.primitives.progressBar.kycLabel}
              showValue
            />
            <ProgressBar
              value={75}
              label={copy.primitives.progressBar.syncLabel}
              showValue
            />
            <ProgressBar value={100} showValue label="Booking Confirmation Complete" />
          </div>
        </Preview>

        {/* 9. EMPTY STATE */}
        <Preview
          title={copy.primitives.emptyState.title}
          subtitle="74px icon tile r26 · Headline 18/800 · Body 14px · CTA button"
        >
          <EmptyState
            heading={copy.primitives.emptyState.heading}
            body={copy.primitives.emptyState.body}
            cta={
              <Button variant="primary" size="md" leftIcon={<Sparkles className="w-4 h-4" />}>
                {copy.primitives.emptyState.cta}
              </Button>
            }
          />
        </Preview>

        {/* 10. KV ROW */}
        <Preview
          title={copy.primitives.kvRow.title}
          subtitle="--sb r9 · Key 11/600 uppercase --t3 · Mono 13/500 value · Flagged warning tint + Check pill"
        >
          <div className="flex flex-col gap-2">
            <KVRow
              label={copy.primitives.kvRow.docType}
              value={copy.primitives.kvRow.docTypeValue}
            />
            <KVRow
              label={copy.primitives.kvRow.docNumber}
              value={copy.primitives.kvRow.docNumberValue}
            />
            <KVRow
              label={copy.primitives.kvRow.expiryDate}
              value={copy.primitives.kvRow.expiryDateValue}
              flagged={isKvFlagged}
              flagLabel={copy.primitives.kvRow.flagLabel}
              onFlagClick={() => setIsKvFlagged(!isKvFlagged)}
            />
            <div className="pt-1 flex justify-end">
              <Button
                variant="neutral"
                size="sm"
                onClick={() => setIsKvFlagged(!isKvFlagged)}
              >
                Toggle Flagged State ({isKvFlagged ? 'Flagged' : 'Normal'})
              </Button>
            </div>
          </div>
        </Preview>

        {/* 11. CHAT BUBBLE */}
        <Preview
          title={copy.primitives.chatBubble.title}
          subtitle="User: --grad, white, r18-18-6-18, max-w 80% · AI: --sb, r18-18-18-6"
        >
          <div className="flex flex-col gap-3 py-1">
            <ChatBubble
              role="user"
              content={copy.primitives.chatBubble.userSample}
              timestamp={copy.primitives.chatBubble.userTime}
            />
            <ChatBubble
              role="agent"
              content={copy.primitives.chatBubble.agentSample}
              timestamp={copy.primitives.chatBubble.agentTime}
            />
          </div>
        </Preview>

        {/* 12. THINKING DOTS */}
        <Preview
          title={copy.primitives.thinkingDots.title}
          subtitle="3 dots bobbing 1.2s stagger (violet → indigo → cyan)"
        >
          <div className="flex flex-col gap-3 items-center py-2">
            <div className="flex items-center gap-3">
              <ThinkingDots size="md" />
              <span className="text-[13px] font-medium text-t2">
                {copy.primitives.thinkingDots.label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ThinkingDots size="sm" />
              <span className="text-[11.5px] font-medium text-t3">
                Inline small indicator
              </span>
            </div>
          </div>
        </Preview>

        {/* 13. CHAT BAR */}
        <Preview
          title={copy.primitives.chatBar.title}
          subtitle="r26 pill: input + attach + 34px gradient send circle · Waveform bars in listening mode"
        >
          <div className="flex flex-col gap-3">
            <ChatBar
              value={chatInputValue}
              onChange={(e) => setChatInputValue(e.target.value)}
              listening={chatBarListening}
              onToggleListening={() => setChatBarListening(!chatBarListening)}
              onSend={() => setChatInputValue('')}
              placeholder={copy.primitives.chatBar.placeholder}
            />
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] text-t3">
                {chatBarListening
                  ? copy.primitives.chatBar.listeningNote
                  : copy.primitives.chatBar.idleNote}
              </span>
              <Button
                variant="neutral"
                size="sm"
                onClick={() => setChatBarListening(!chatBarListening)}
              >
                {copy.primitives.chatBar.toggleListening}
              </Button>
            </div>
          </div>
        </Preview>
      </section>

      {/* DOMAIN COMPONENTS (SPEC §5) */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-tx">{copy.domain.sectionTitle}</h2>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-ia/15 text-ia font-semibold">
              SPEC §5
            </span>
          </div>
          <p className="text-xs text-t3">{copy.domain.sectionSubtitle}</p>
        </div>

        {/* 1. LOGOMARK */}
        <Preview
          title={copy.domain.logoMark.title}
          subtitle="Official Arabic 'رحلة' Transparent SVG Mark + Brand Gradient Fill + Spaced Wordmark"
        >
          <div className="flex flex-col items-center justify-center gap-4 py-2">
            <LogoMark size="display" showWordmark={true} />
            <div className="flex items-center justify-around w-full pt-3 border-t border-ln">
              <LogoMark size="lg" showWordmark={true} />
              <LogoMark size="md" showWordmark={true} wordmarkPosition="side" />
              <LogoMark size="sm" showWordmark={false} />
            </div>
          </div>
        </Preview>

        {/* 2. FLIGHTCARD */}
        <Preview
          title={copy.domain.flightCard.title}
          subtitle="26px airline tile · Route grid 21/800 mono · Ticking quote countdown · Select CTA"
        >
          <div className="flex flex-col gap-3">
            {/* Local Mock Flight 1 (Airblue Non-Stop) */}
            {mockFlights[0] && (
              <FlightCard
                flight={mockFlights[0]}
                selected={selectedFlightId === mockFlights[0].id}
                onSelect={() => {
                  if (mockFlights[0]) {
                    setSelectedFlightId(mockFlights[0].id);
                    setToastState({
                      isOpen: true,
                      message: `Selected ${mockFlights[0].airline.name} (${mockFlights[0].outbound.flightNumber})`,
                      variant: 'success',
                    });
                  }
                }}
                secondsLeft={mockFlights[0].quoteExpirySeconds}
              />
            )}

            {/* Local Mock Flight 2 (Overnight Arrival + 1 stop) */}
            {mockFlights[1] && (
              <FlightCard
                flight={mockFlights[1]}
                selected={selectedFlightId === mockFlights[1].id}
                onSelect={() => {
                  if (mockFlights[1]) {
                    setSelectedFlightId(mockFlights[1].id);
                    setToastState({
                      isOpen: true,
                      message: `Selected ${mockFlights[1].airline.name} (${mockFlights[1].outbound.flightNumber})`,
                      variant: 'success',
                    });
                  }
                }}
                secondsLeft={480}
              />
            )}
          </div>
        </Preview>

        {/* 3. ROUTERAIL */}
        <Preview
          title={copy.domain.routeRail.title}
          subtitle="Vertical Origin (outline) → Gradient Line → Dest (cyan dot) + Stops"
        >
          <div className="bg-sf border border-ln rounded-[14px] p-4">
            <RouteRail
              origin={{
                name: 'Karachi Jinnah Intl',
                code: 'KHI',
                time: '08:30',
                caption: 'Terminal 1 · Gate B4',
              }}
              stops={[
                {
                  name: 'Muscat International',
                  code: 'MCT',
                  time: '10:45',
                  caption: '1h 15m layover · Same aircraft',
                },
              ]}
              destination={{
                name: 'Jeddah King Abdulaziz Intl',
                code: 'JED',
                time: '14:20',
                caption: 'Hajj & Umrah Terminal',
              }}
            />
          </div>
        </Preview>

        {/* 4. SEATSINDICATOR */}
        <Preview
          title={copy.domain.seatsIndicator.title}
          subtitle="8×8 r3 squares · filled = accent, free = --ln"
        >
          <div className="flex flex-col gap-3 bg-sf border border-ln rounded-[14px] p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-t2 font-medium">Lahore to Hunza Trip (4/6 filled):</span>
              <SeatsIndicator totalSeats={6} filledSeats={4} />
            </div>
            <div className="flex items-center justify-between border-t border-ln pt-2">
              <span className="text-xs text-t2 font-medium">Dubai Tech Trip (Full 4/4):</span>
              <SeatsIndicator totalSeats={4} filledSeats={4} />
            </div>
            <div className="flex items-center justify-between border-t border-ln pt-2">
              <span className="text-xs text-t2 font-medium">Skardu Expedition (1/8 filled):</span>
              <SeatsIndicator totalSeats={8} filledSeats={1} />
            </div>
          </div>
        </Preview>

        {/* 5. SCANFRAME */}
        <Preview
          title={copy.domain.scanFrame.title}
          subtitle="~1.55:1 aspect · 4 cyan corners (3px) · 16%↔84% 2.4s sweep · MRZ preview"
        >
          <ScanFrame isScanning={true} />
        </Preview>

        {/* 6. VOICEORB */}
        <Preview
          title={copy.domain.voiceOrb.title}
          subtitle="120px gradient orb · 60px glow · 2 expanding cyan pulse rings"
        >
          <div className="flex flex-col items-center justify-center py-4">
            <VoiceOrb
              isListening={voiceOrbListening}
              onClick={() => setVoiceOrbListening(!voiceOrbListening)}
            />
            <Button
              variant="neutral"
              size="sm"
              className="mt-4"
              onClick={() => setVoiceOrbListening(!voiceOrbListening)}
            >
              {voiceOrbListening ? 'Pause Voice Orb' : 'Activate Voice Orb'}
            </Button>
          </div>
        </Preview>

        {/* 7. POSTCARD */}
        <Preview
          title={copy.domain.postCard.title}
          subtitle="Header · 4:5 image + bottom gradient + location · Actions · Bookable strip CTA"
        >
          {mockPosts[0] && (
            <PostCard
              post={mockPosts[0]}
              onBookTripClick={() => {
                setToastState({
                  isOpen: true,
                  message: `Navigating to booking for ${mockPosts[0]?.bookableStrip?.destination ?? 'Hunza'}`,
                  variant: 'ai',
                });
              }}
            />
          )}
        </Preview>

        {/* 8. MASONRYTILE */}
        <Preview
          title={copy.domain.masonryTile.title}
          subtitle="2-column masonry · r13 image · 8px/800 dark save pill top-right · caption overlay"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <MasonryTile
              title="Attabad Lake"
              subtitle="Hunza Valley"
              aspect="tall"
              saved={true}
              onSaveToggle={(saved) => {
                setToastState({
                  isOpen: true,
                  message: saved ? 'Saved Attabad Lake to travel board' : 'Removed Attabad Lake from board',
                  variant: 'neutral',
                });
              }}
            />
            <MasonryTile
              title="Passu Cones"
              subtitle="Karakoram Highway"
              aspect="portrait"
              saved={false}
              onSaveToggle={(saved) => {
                setToastState({
                  isOpen: true,
                  message: saved ? 'Saved Passu Cones to travel board' : 'Removed Passu Cones from board',
                  variant: 'neutral',
                });
              }}
            />
          </div>
        </Preview>

        {/* 9. STORYTRAY */}
        <Preview
          title={copy.domain.storyTray.title}
          subtitle="h-scroll · First slot 'Your story +' · 40px ringed avatars · 9px truncated labels"
        >
          <StoryTray
            stories={demoStories}
            onStoryClick={(id) => {
              setToastState({
                isOpen: true,
                message: `Opening story viewer for user #${id}`,
                variant: 'neutral',
              });
            }}
            onAddStoryClick={() => {
              setToastState({
                isOpen: true,
                message: 'Opening story creator / camera',
                variant: 'neutral',
              });
            }}
          />
        </Preview>
      </section>

      {/* MOCK DATA VERIFICATION SECTION (SPEC §7) */}
      <section className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-tx">{copy.screens.dev.mockSectionTitle}</h2>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-sb text-t2 font-semibold">
              SPEC §7
            </span>
          </div>
          <p className="text-xs text-t3">{copy.screens.dev.mockSectionSubtitle}</p>
        </div>

        {/* Horizontal Navigation Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
          {(
            [
              { id: 'flights', label: `${copy.screens.dev.tabFlights} (${mockFlights.length})` },
              { id: 'posts', label: `${copy.screens.dev.tabPosts} (${mockPosts.length})` },
              { id: 'trips', label: `${copy.screens.dev.tabTrips} (${mockTrips.length})` },
              { id: 'travellers', label: `${copy.screens.dev.tabTravellers} (${mockTravellers.length})` },
              { id: 'notifications', label: `${copy.screens.dev.tabNotifications} (${mockNotifications.length})` },
            ] as const
          ).map((tab) => {
            const isActive = activeMockTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`mock-tab-${tab.id}`}
                type="button"
                onClick={() => setActiveMockTab(tab.id)}
                className={`min-h-[34px] px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-ia text-sf border-ia'
                    : 'bg-sb text-t2 border-ln hover:text-tx hover:border-ls'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Flights */}
        {activeMockTab === 'flights' && (
          <div className="flex flex-col gap-3">
            <div className="text-[11.5px] text-t3 flex items-center justify-between">
              <span>9 options KHI ⇄ JED (12–19 Oct, 2 pax)</span>
              <span className="font-mono font-bold text-ia">PKR 48K–185K</span>
            </div>
            <div className="flex flex-col gap-3">
              {mockFlights.map((flight) => (
                <div
                  key={flight.id}
                  className="bg-sb border border-ln rounded-[14px] p-3 flex flex-col gap-2.5"
                >
                  {/* Flight Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-[26px] h-[26px] rounded-[8px] flex items-center justify-center text-white font-mono font-bold text-xs shadow-sm"
                        style={{ background: flight.airline.gradient }}
                      >
                        {flight.airline.code}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-tx leading-tight block">
                          {flight.airline.name}
                        </span>
                        <span className="text-[10.5px] text-t3 font-mono">
                          {flight.outbound.flightNumber}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sf border border-ln text-t2">
                      {flight.outbound.stops === 0 ? copy.screens.dev.nonStop : copy.screens.dev.oneStop}
                    </span>
                  </div>

                  {/* Route & Times */}
                  <div className="grid grid-cols-3 items-center text-center bg-sf border border-ln rounded-[11px] p-2">
                    <div className="text-start">
                      <span className="font-mono text-base font-extrabold text-tx tabular-nums block">
                        {flight.outbound.departureTime}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-t3">
                        {flight.outbound.departureAirport}
                      </span>
                    </div>

                    <div className="flex flex-col items-center">
                      <span className="text-[10.5px] font-mono text-t2 font-medium">
                        {flight.outbound.duration}
                      </span>
                      <div className="w-full flex items-center justify-center my-0.5">
                        <div className="h-[1px] bg-ls flex-1" />
                        <Plane className="w-3 h-3 text-ia mx-1" />
                        <div className="h-[1px] bg-ls flex-1" />
                      </div>
                      {flight.outbound.stopAirport && (
                        <span className="text-[9.5px] font-mono text-wn font-semibold">
                          via {flight.outbound.stopAirport}
                        </span>
                      )}
                    </div>

                    <div className="text-end">
                      <span className="font-mono text-base font-extrabold text-tx tabular-nums block">
                        {flight.outbound.arrivalTime}
                        {flight.outbound.nextDayArrival && (
                          <span className="text-[9px] text-wn ms-0.5 font-sans">+1d</span>
                        )}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-t3">
                        {flight.outbound.arrivalAirport}
                      </span>
                    </div>
                  </div>

                  {/* Selection Reason */}
                  <div className="text-[11px] font-medium text-ia bg-sf/60 px-2 py-1 rounded-[8px] border border-ln flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-ia flex-shrink-0" />
                    <span className="truncate">{flight.selectionReason}</span>
                  </div>

                  {/* Baggage & Refundability & Expiry */}
                  <div className="flex items-center justify-between text-[10.5px] text-t3 border-t border-ln pt-1.5">
                    <div className="flex items-center gap-1">
                      <Luggage className="w-3 h-3 text-t2" />
                      <span>{flight.baggage}</span>
                    </div>
                    <div className="flex items-center gap-1 text-wn font-mono">
                      <Clock className="w-3 h-3 text-wn" />
                      <span>{Math.floor(flight.quoteExpirySeconds / 60)}m left</span>
                    </div>
                  </div>

                  {/* Pricing Footer */}
                  <div className="flex items-center justify-between pt-0.5">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-t3">{copy.screens.dev.totalForTwo}</span>
                      <span className="font-mono text-sm font-extrabold text-tx tabular-nums">
                        PKR {flight.totalPricePKR.toLocaleString()}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-t2">
                      PKR {flight.pricePerPersonPKR.toLocaleString()} /pax
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Posts */}
        {activeMockTab === 'posts' && (
          <div className="flex flex-col gap-3">
            {mockPosts.map((post) => (
              <div
                key={post.id}
                className="bg-sb border border-ln rounded-[14px] p-3 flex flex-col gap-2.5"
              >
                {/* Author Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-extrabold text-xs shadow-sm"
                      style={{ background: gradientTokenMap[post.author.gradientVariant] }}
                    >
                      {post.author.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-tx">{post.author.name}</span>
                        <span className="text-[10.5px] text-t3">{post.author.handle}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10.5px] text-t2">
                        <MapPin className="w-3 h-3 text-ia" />
                        <span>
                          {post.location}, {post.country}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10.5px] font-mono text-t3">{post.timestamp}</span>
                </div>

                {/* Caption */}
                <p className="text-[13px] text-tx leading-relaxed">{post.caption}</p>

                {/* Bookable Strip CTA (if present) */}
                {post.bookableStrip && (
                  <div className="bg-sf border border-ia/40 rounded-[11px] p-2.5 flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="text-[9.5px] font-bold text-ia uppercase tracking-wider">
                        {copy.screens.dev.bookableStripPrefix}
                      </span>
                      <span className="text-xs font-bold text-tx">
                        {post.bookableStrip.destination}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-t2">
                        from PKR {post.bookableStrip.startingPricePKR.toLocaleString()}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ia text-sf text-[11px] font-bold">
                      {post.bookableStrip.ctaText}
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                )}

                {/* Actions & Metrics */}
                <div className="flex items-center justify-between border-t border-ln pt-2 text-xs text-t2">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 font-mono text-[11.5px]">
                      <Heart className="w-3.5 h-3.5 text-soc" />
                      {post.likeCount}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11.5px]">
                      <MessageSquare className="w-3.5 h-3.5 text-ia" />
                      {post.commentCount}
                    </span>
                  </div>
                  <span className="text-[10.5px] text-t3 font-mono">{post.id}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Trips */}
        {activeMockTab === 'trips' && (
          <div className="flex flex-col gap-3">
            {mockTrips.map((trip) => (
              <div
                key={trip.id}
                className="bg-sb border border-ln rounded-[14px] p-3 flex flex-col gap-2.5"
              >
                {/* Trip Header */}
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-mono text-t3">{trip.id}</span>
                  <span
                    className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full ${
                      trip.isFull
                        ? 'bg-er-bg text-er'
                        : 'bg-ok-bg text-ok'
                    }`}
                  >
                    {trip.isFull
                      ? copy.screens.dev.seatsFull
                      : `${trip.availableSeats} ${copy.screens.dev.seatsRemaining}`}
                  </span>
                </div>

                <h3 className="text-xs font-bold text-tx leading-snug">{trip.title}</h3>

                {/* Route Rail preview */}
                <div className="bg-sf border border-ln rounded-[11px] p-2 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11.5px] font-bold text-tx">
                    <span>{trip.origin}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-ia" />
                    <span>{trip.destination}</span>
                  </div>
                  <span className="text-[10.5px] text-t3 truncate">
                    Via: {trip.routeStops.join(' → ')}
                  </span>
                </div>

                {/* Host and Dates */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-[10.5px]"
                      style={{ background: gradientTokenMap[trip.host.gradientVariant] }}
                    >
                      {trip.host.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-tx text-[11.5px]">{trip.host.name}</span>
                        {trip.host.verified && (
                          <ShieldCheck className="w-3 h-3 text-ok" />
                        )}
                      </div>
                      <span className="text-[10px] text-t3">
                        ★ {trip.host.rating} ({trip.host.tripsCompleted} trips)
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-t2">{trip.dates}</span>
                </div>

                {/* Members list & Cost */}
                <div className="flex items-center justify-between border-t border-ln pt-2">
                  <div className="flex items-center -space-x-1.5">
                    {trip.members.map((m) => (
                      <div
                        key={m.id}
                        title={m.name}
                        className="w-6 h-6 rounded-full border border-sf flex items-center justify-center text-white text-[9px] font-bold"
                        style={{ background: gradientTokenMap[m.gradientVariant] }}
                      >
                        {m.initials}
                      </div>
                    ))}
                    <span className="ms-2 text-[10.5px] font-mono text-t3">
                      {trip.filledSeats}/{trip.totalSeats} seats
                    </span>
                  </div>
                  <div className="text-end">
                    <span className="font-mono text-xs font-bold text-tx tabular-nums">
                      PKR {trip.perPersonCostPKR.toLocaleString()}
                    </span>
                    <span className="text-[9.5px] text-t3 block">/person</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Travellers */}
        {activeMockTab === 'travellers' && (
          <div className="flex flex-col gap-3">
            {mockTravellers.map((traveller) => (
              <div
                key={traveller.id}
                className="bg-sb border border-ln rounded-[14px] p-3 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-ia" />
                    <span className="text-xs font-extrabold text-tx">
                      {traveller.givenNames} {traveller.surname}
                    </span>
                  </div>
                  {traveller.isPrimary && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-ia text-sf">
                      Primary
                    </span>
                  )}
                </div>

                {/* KV Rows */}
                <div className="grid grid-cols-2 gap-2 bg-sf border border-ln rounded-[11px] p-2.5">
                  <div>
                    <span className="text-[9.5px] font-bold text-t3 uppercase">Document</span>
                    <p className="font-mono text-xs font-semibold text-tx">
                      {traveller.documentNumber}
                    </p>
                  </div>
                  <div>
                    <span className="text-[9.5px] font-bold text-t3 uppercase">Nationality</span>
                    <p className="font-mono text-xs font-semibold text-tx">
                      {traveller.nationality}
                    </p>
                  </div>
                  <div>
                    <span className="text-[9.5px] font-bold text-t3 uppercase">DOB</span>
                    <p className="font-mono text-xs font-semibold text-tx">
                      {traveller.dateOfBirth}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9.5px] font-bold text-t3 uppercase">Expiry</span>
                      {traveller.fieldConfidence?.expiryDate === 'low' && (
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-wn-bg text-wn inline-flex items-center gap-0.5">
                          <AlertTriangle className="w-2.5 h-2.5" />
                          Check
                        </span>
                      )}
                    </div>
                    <p
                      className={`font-mono text-xs font-semibold ${
                        traveller.fieldConfidence?.expiryDate === 'low'
                          ? 'text-wn font-bold'
                          : 'text-tx'
                      }`}
                    >
                      {traveller.expiryDate}
                    </p>
                  </div>
                </div>

                {traveller.fieldConfidence?.expiryDate === 'low' && (
                  <div className="p-2 rounded-[8px] bg-wn-bg border border-wn/40 flex items-start gap-1.5 text-[10.5px] text-wn">
                    <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                    <span>
                      OCR confidence flagged low on expiry date (30/09/2028). User verification required
                      at review step.
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Tab 5: Notifications */}
        {activeMockTab === 'notifications' && (
          <div className="flex flex-col gap-3">
            {mockNotifications.map((notif) => (
              <div
                key={notif.id}
                className="bg-sb border border-ln rounded-[14px] p-3 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        notif.isRead ? 'bg-ls' : 'bg-ia'
                      }`}
                    />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-t2">
                      {notif.type.replace('_', ' ')}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-t3">{notif.timestamp}</span>
                </div>

                <h4 className="text-xs font-bold text-tx">{notif.title}</h4>
                <p className="text-[12px] text-t2 leading-relaxed">{notif.message}</p>

                {notif.meta?.priceDropPKR && (
                  <div className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-ok">
                    <span>Drop: -PKR {notif.meta.priceDropPKR.toLocaleString()}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Brand Gradients */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-ia" />
          <h2 className="text-sm font-bold text-tx">Brand Gradients & Elevation</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-16 rounded-[14px] bg-grad shadow-brand flex items-center justify-center p-2 text-center text-white font-bold text-xs">
            --grad + shadow-brand
          </div>
          <div className="h-16 rounded-[14px] bg-grad-2 flex items-center justify-center p-2 text-center text-white font-bold text-xs border border-ln">
            --grad-2 (fills & avatars)
          </div>
        </div>
      </section>

      {/* Semantic Color Tokens */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-bold text-tx">{copy.screens.dev.systemTokens}</h2>
        <div className="grid grid-cols-2 gap-2">
          {tokenList.map((token) => (
            <div
              key={token.label}
              className={`p-2.5 rounded-[11px] border ${token.borderClass} ${token.bgClass} flex flex-col justify-between h-14`}
            >
              <span className={`text-[10.5px] font-mono font-bold leading-none ${token.textClass}`}>
                {token.label}
              </span>
              <span className={`text-[9.5px] opacity-80 ${token.textClass}`}>var(...)</span>
            </div>
          ))}
        </div>
      </section>

      {/* Typography Validation */}
      <section className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3">
        <h2 className="text-sm font-bold text-tx">Typography Verification</h2>
        <div className="flex flex-col gap-2">
          <div>
            <span className="text-[11px] font-bold text-t3 uppercase">
              Plus Jakarta Sans (Body 15px)
            </span>
            <p className="text-[15px] font-medium text-tx">
              Karachi (KHI) to Jeddah (JED) — 2 adults, economy.
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-t3 uppercase">
              JetBrains Mono (Stats / Codes)
            </span>
            <p className="font-mono text-sm font-semibold tracking-wide text-ia tabular-nums">
              PKR 148,500 · PNR: SKY7Q2 · 14:35 UTC
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-t3 uppercase">Tajawal 700 (Logo Mark)</span>
            <p className="font-tajawal text-2xl font-bold text-tx">رحلة</p>
          </div>
        </div>
      </section>

      {/* Placeholder Routes Navigation */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-ia" />
          <h2 className="text-sm font-bold text-tx">Placeholder Routes</h2>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { path: '/home', label: copy.nav.home },
            { path: '/discover', label: copy.nav.discover },
            { path: '/rihla', label: copy.nav.rihla },
            { path: '/trips', label: copy.nav.trips },
            { path: '/profile', label: copy.nav.profile },
            { path: '/dev', label: copy.nav.dev },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="px-3 py-2 text-center rounded-[11px] bg-sb border border-ln text-xs font-bold text-t2 hover:text-ia hover:border-ia transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <footer className="text-center text-[11px] text-t3 border-t border-ln pt-4">
        {copy.screens.dev.viewportNotice}
      </footer>

      {/* Live Interactive Overlays for Acceptance Testing */}
      <BottomSheet
        isOpen={isBottomSheetOpen}
        onClose={() => setIsBottomSheetOpen(false)}
        title={copy.primitives.bottomSheet.sheetTitle}
      >
        <div className="flex flex-col gap-4">
          <p className="text-[14px] text-t2 leading-relaxed">
            {copy.primitives.bottomSheet.sheetBody}
          </p>
          <div className="p-3 bg-sb rounded-[14px] border border-ln flex flex-col gap-2">
            <span className="text-[11px] font-bold text-t3 uppercase">Baggage Details</span>
            <span className="font-mono text-[13px] text-tx">2× 23kg Checked Baggage · 1× 7kg Cabin</span>
          </div>
          <Button
            id="dev-sheet-close-cta"
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => setIsBottomSheetOpen(false)}
          >
            {copy.primitives.bottomSheet.close}
          </Button>
        </div>
      </BottomSheet>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={copy.primitives.modal.modalTitle}
        description={copy.primitives.modal.modalDesc}
        actions={
          <>
            <Button
              id="dev-modal-cancel-btn"
              variant="ghost"
              size="md"
              onClick={() => setIsModalOpen(false)}
            >
              {copy.primitives.modal.cancel}
            </Button>
            <Button
              id="dev-modal-confirm-btn"
              variant="danger"
              size="md"
              onClick={() => {
                setIsModalOpen(false);
                setToastState({
                  isOpen: true,
                  message: 'Booking reservation was cancelled.',
                  variant: 'neutral',
                });
              }}
            >
              {copy.primitives.modal.confirm}
            </Button>
          </>
        }
      >
        <div className="p-3 rounded-[12px] bg-wn-bg border border-wn text-wn text-xs">
          Airline policies require all cancellations to be submitted at least 24 hours prior to scheduled departure.
        </div>
      </Modal>

      <Toast
        isOpen={toastState.isOpen}
        onClose={() => setToastState((prev) => ({ ...prev, isOpen: false }))}
        message={toastState.message}
        description={toastState.description}
        variant={toastState.variant}
        durationMs={3000}
      />
    </div>
  );
};
