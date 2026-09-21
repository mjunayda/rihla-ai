import React, { useState } from 'react';
import { useThemeStore } from '@/store/useThemeStore';
import { copy } from '@/copy';
import { Link } from 'react-router-dom';
import {
  Sun,
  Moon,
  Sparkles,
  Navigation,
  Layers,
  Check,
  Plane,
  MapPin,
  UserCheck,
  Clock,
  AlertTriangle,
  ShieldCheck,
  Heart,
  MessageSquare,
  ArrowRight,
  Luggage,
} from 'lucide-react';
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
  const { theme, toggleTheme } = useThemeStore();
  const [activeMockTab, setActiveMockTab] = useState<MockTab>('flights');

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
    </div>
  );
};
