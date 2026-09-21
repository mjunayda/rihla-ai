import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Star,
  Settings,
  Edit3,
  Lock,
  Archive,
  Plane,
  Calendar,
  Ticket,
  ChevronRight,
  Grid,
  ListFilter,
  Bookmark,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Avatar } from '@/components/ui/Avatar';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { Segmented } from '@/components/ui/Segmented';
import { WorldMapSvg } from './WorldMapSvg';
import { RouteRail } from '@/components/domain/RouteRail';
import { useSessionStore } from '@/store/useSessionStore';
import { useBookingStore } from '@/store/bookingStore';
import { useDiscoverStore } from '@/store/useDiscoverStore';
import { useTravellerStore } from '@/store/useTravellerStore';
import { useTripsStore } from '@/store/useTripsStore';
import { mockPins } from '@/mocks/pins';
import { copy } from '@/copy';

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { name, handle, homeAirport, verified, bio } = useSessionStore();
  const { bookedTrip, bookedTrips } = useBookingStore();
  const { savedPinIds } = useDiscoverStore();
  const { travellers } = useTravellerStore();

  const [tripsTab, setTripsTab] = useState<'grid' | 'timeline'>('grid');

  // Any trip created in task-11 appears under upcoming trips
  const allBookedTrips = bookedTrip
    ? [bookedTrip, ...bookedTrips.filter((t) => t.id !== bookedTrip.id)]
    : bookedTrips;

  // Saved pins / boards
  const savedPinsList = mockPins.filter((p) => !!savedPinIds[p.id]);

  const { trips: allTrips, userCreatedTripIds } = useTripsStore();
  const createdJourneys = allTrips
    .filter((t) => userCreatedTripIds.includes(t.id))
    .map((t) => ({
      id: t.id,
      title: t.title,
      destination: t.destination,
      dates: t.dates,
      type: `Connected Host · ${t.totalSeats} pax`,
      origin: { code: t.origin.slice(0, 3).toUpperCase(), name: t.origin, time: '08:00' },
      destinationStop: { code: t.destination.slice(0, 3).toUpperCase(), name: t.destination, time: '18:00' },
      stops: t.routeStops.slice(1, -1).map((s) => ({ name: s })),
      pricePKR: t.perPersonCostPKR,
      gradient: 'from-violet-900 via-purple-900 to-indigo-950',
      badge: 'Hosted Trip',
    }));

  // Mock past journeys for grid / timeline display
  const baseProfileJourneys = [
    {
      id: 'journey-1',
      title: 'Autumn Foliage: Hunza & Passu Cones',
      destination: 'Gilgit-Baltistan',
      dates: '24 Oct – 31 Oct 2026',
      type: 'Connected Group · 4 pax',
      origin: { code: 'LHE', name: 'Lahore', time: '07:00' },
      destinationStop: { code: 'HNZ', name: 'Hunza Valley', time: '14:30' },
      stops: [{ code: 'ISB', name: 'Islamabad' }],
      pricePKR: 42000,
      gradient: 'from-amber-900 via-orange-900 to-rose-950',
      badge: 'Group Road',
    },
    {
      id: 'journey-2',
      title: 'Dubai GITEX & Desert Stargazing',
      destination: 'United Arab Emirates',
      dates: '14 Nov – 19 Nov 2025',
      type: 'International Flight',
      origin: { code: 'LHE', name: 'Lahore', time: '09:20' },
      destinationStop: { code: 'DXB', name: 'Dubai T3', time: '11:45' },
      pricePKR: 88500,
      gradient: 'from-blue-900 via-indigo-950 to-purple-950',
      badge: 'Completed',
    },
    {
      id: 'journey-3',
      title: 'Karakoram High Desert: Skardu Lakes',
      destination: 'Skardu, Gilgit',
      dates: '12 Jul – 19 Jul 2025',
      type: 'Domestic Flight',
      origin: { code: 'ISB', name: 'Islamabad', time: '07:15' },
      destinationStop: { code: 'KDU', name: 'Skardu', time: '10:00' },
      stops: [{ code: 'GIL', name: 'Gilgit' }],
      pricePKR: 38500,
      gradient: 'from-purple-900 via-indigo-900 to-cyan-950',
      badge: 'Completed',
    },
  ];

  const profileJourneys = [...createdJourneys, ...baseProfileJourneys];

  return (
    <div className="flex-1 flex flex-col bg-bg">
      <AppBar
        title={copy.screens.profile.title}
        subtitle={copy.screens.profile.subtitle}
        showBack={false}
        actions={
          <div className="flex items-center gap-1">
            <button
              onClick={() => navigate('/profile/settings')}
              className="w-8 h-8 rounded-full bg-sb flex items-center justify-center text-tx hover:text-ia transition-colors"
              aria-label="Open Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 pb-20">
        {/* ========================================================================= */}
        {/* 1. TRAVEL-LED HEADER PER SPEC                                             */}
        {/* ========================================================================= */}
        <div className="w-full bg-sf border border-ln rounded-[24px] p-4 flex flex-col gap-4 shadow-sm">
          {/* Avatar + Name + Handle + Verified Badge */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <Avatar
                initials="MJ"
                size={78}
                gradientVariant="grad-2"
                storyRing="unseen"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h1 className="text-[20px] font-extrabold text-tx leading-tight">
                    {name || 'Muhammad Junaid'}
                  </h1>
                  {verified !== false && (
                    <Pill variant="brand" className="text-[9.5px] font-bold">
                      <ShieldCheck className="w-3 h-3 me-0.5 inline" />
                      VERIFIED
                    </Pill>
                  )}
                </div>
                <span className="text-[13px] font-medium text-t3">
                  {handle || '@junaid.travels'}
                </span>
                <span className="text-[11px] font-mono text-ia mt-0.5 font-bold">
                  Home Airport: {homeAirport || 'LHE'}
                </span>
              </div>
            </div>
          </div>

          {/* Bio text */}
          <p className="text-[13px] text-t2 leading-snug">
            {bio ||
              'Alpine enthusiast & autonomous travel advocate. 6 countries and counting across South Asia, Middle East & Caucasus.'}
          </p>

          {/* Quick profile actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              className="flex-1 text-[12.5px] h-9"
              onClick={() => navigate('/profile/edit')}
            >
              <Edit3 className="w-3.5 h-3.5 me-1.5" />
              Edit Profile
            </Button>
            <Button
              variant="neutral"
              size="sm"
              className="flex-1 text-[12.5px] h-9"
              onClick={() => navigate('/profile/documents')}
            >
              <Lock className="w-3.5 h-3.5 me-1.5 text-ia" />
              Wallet ({travellers.length})
            </Button>
            <Button
              variant="neutral"
              size="sm"
              className="px-3 text-[12.5px] h-9"
              onClick={() => navigate('/profile/archive')}
            >
              <Archive className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* STATS ROW (countries 6, cities 14, 31,420 km) */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-ln">
            <div className="flex flex-col items-center justify-center p-2.5 rounded-[14px] bg-sb/60 border border-ln">
              <span className="font-mono text-[22px] font-extrabold text-tx tabular-nums leading-none">
                6
              </span>
              <span className="text-[11px] font-bold text-t3 uppercase tracking-wider mt-1">
                {copy.screens.profile.stats.countries}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2.5 rounded-[14px] bg-sb/60 border border-ln">
              <span className="font-mono text-[22px] font-extrabold text-tx tabular-nums leading-none">
                14
              </span>
              <span className="text-[11px] font-bold text-t3 uppercase tracking-wider mt-1">
                {copy.screens.profile.stats.cities}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2.5 rounded-[14px] bg-sb/60 border border-ln">
              <div className="flex items-baseline gap-0.5">
                <span className="font-mono text-[20px] font-extrabold text-tx tabular-nums leading-none">
                  31,420
                </span>
                <span className="text-[10px] font-mono text-t3">km</span>
              </div>
              <span className="text-[11px] font-bold text-t3 uppercase tracking-wider mt-1">
                {copy.screens.profile.stats.distance}
              </span>
            </div>
          </div>

          {/* SIMPLIFIED INLINE FLAT SVG WORLD MAP (<20KB) WITH 6 COUNTRIES FILLED VIOLET */}
          <WorldMapSvg onOpenMap={() => navigate('/profile/map')} />

          {/* TRUST ROW (Connected rating 4.8, 9 trips completed) */}
          <div className="flex items-center justify-between p-3 rounded-[14px] bg-sb border border-ln">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[8px] bg-wn/15 text-wn flex items-center justify-center">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12.5px] font-bold text-tx leading-tight">
                  ★ {copy.screens.profile.trust.ratingValue}
                </span>
                <span className="text-[10px] text-t3 uppercase tracking-wider font-semibold">
                  {copy.screens.profile.trust.connectedRating}
                </span>
              </div>
            </div>

            <div className="h-6 w-px bg-ln" />

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[8px] bg-ia/15 text-ia flex items-center justify-center">
                <Plane className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12.5px] font-bold text-tx leading-tight">
                  {copy.screens.profile.trust.tripsValue}
                </span>
                <span className="text-[10px] text-t3 uppercase tracking-wider font-semibold">
                  {copy.screens.profile.trust.tripsCompleted}
                </span>
              </div>
            </div>

            <div className="h-6 w-px bg-ln" />

            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-ok" />
              <span className="text-[11px] font-bold text-tx">
                {copy.screens.profile.trust.verifiedId}
              </span>
            </div>
          </div>

          {/* FOLLOWER/FOLLOWING COUNTS ONE ROW DOWN AND SMALLER */}
          <div className="flex items-center justify-center gap-2 text-[12px] text-t3">
            <span className="font-semibold text-tx">428</span>
            <span>{copy.screens.profile.social.followers}</span>
            <span>·</span>
            <span className="font-semibold text-tx">192</span>
            <span>{copy.screens.profile.social.following}</span>
          </div>
        </div>

        {/* PREVIEW OTHER USER PROFILE SHORTCUT BANNER */}
        <div
          onClick={() => navigate('/profile/user/zara')}
          className="w-full bg-gradient-to-r from-ia/10 via-aiq/10 to-soc/10 border border-ia/25 rounded-[16px] p-3 flex items-center justify-between cursor-pointer hover:border-ia transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-grad-2 text-white font-bold text-[12px] flex items-center justify-center">
              ZK
            </div>
            <div>
              <span className="text-[12.5px] font-bold text-tx block leading-tight">
                {copy.screens.profile.otherUser.viewOtherPrompt}
              </span>
              <span className="text-[11px] text-t3">
                Zara Khan (@zara.explore) · 11 countries · Follow
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-ia" />
        </div>

        {/* ========================================================================= */}
        {/* NEXT-TRIP CARD (KHI → JED) + TASK-11 TRIP INTEGRATION                     */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
              {copy.screens.profile.nextTrip.badge}
            </span>
            <Pill variant="brand" className="text-[9.5px] font-bold">
              {copy.screens.profile.nextTrip.countdown}
            </Pill>
          </div>

          {allBookedTrips.length > 0 ? (
            /* DYNAMIC BOOKED TRIP FROM TASK-11 */
            allBookedTrips.map((trip) => (
              <div
                key={trip.id}
                className="w-full bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3 shadow-sm hover:border-ia/40 transition-colors"
              >
                {/* Header: Airline + PNR + Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-[10px] bg-grad-2 text-white flex items-center justify-center font-bold text-[13px] shadow-sm">
                      {trip.flight.airline.code}
                    </div>
                    <div>
                      <span className="text-[14px] font-bold text-tx block leading-tight">
                        {trip.flight.airline.name} · {trip.flight.outbound.flightNumber}
                      </span>
                      <span className="text-[11.5px] text-t3">
                        PNR: <strong className="font-mono text-tx">{trip.pnr}</strong>
                      </span>
                    </div>
                  </div>

                  <Pill variant="success" className="text-[10px] font-bold">
                    {copy.screens.profile.nextTrip.statusConfirmed}
                  </Pill>
                </div>

                {/* Route detail */}
                <div className="flex items-center justify-between pt-2 border-t border-ln">
                  <div className="flex flex-col">
                    <span className="font-mono text-[18px] font-extrabold text-tx tabular-nums">
                      {trip.flight.outbound.departureTime}
                    </span>
                    <span className="font-mono text-[12px] font-bold text-ia">
                      {trip.flight.outbound.departureAirport}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-t3">
                    <div className="w-16 h-px bg-ln relative flex items-center justify-center">
                      <Plane className="w-3.5 h-3.5 text-ia" />
                    </div>
                    <span>Non-stop</span>
                  </div>

                  <div className="flex flex-col text-end">
                    <span className="font-mono text-[18px] font-extrabold text-tx tabular-nums">
                      {trip.flight.outbound.arrivalTime}
                    </span>
                    <span className="font-mono text-[12px] font-bold text-ia">
                      {trip.flight.outbound.arrivalAirport}
                    </span>
                  </div>
                </div>

                {/* E-Ticket Numbers */}
                <div className="flex flex-col gap-1 pt-1">
                  {trip.eTickets.map((etk) => (
                    <div
                      key={etk.ticketNumber}
                      className="flex items-center justify-between p-2 rounded-[10px] bg-sb border border-ln text-[11.5px]"
                    >
                      <div className="flex items-center gap-2">
                        <Ticket className="w-3.5 h-3.5 text-ia" />
                        <span className="font-semibold text-tx uppercase truncate max-w-[170px]">
                          {etk.passengerName}
                        </span>
                      </div>
                      <span className="font-mono font-bold text-ia">
                        {etk.ticketNumber}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            /* DEFAULT NEXT-TRIP CARD (KHI -> JED) */
            <div className="w-full bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-[10px] bg-grad-2 text-white flex items-center justify-center font-bold text-[13px] shadow-sm">
                    SV
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-tx block leading-tight">
                      {copy.screens.profile.nextTrip.airline}
                    </span>
                    <span className="text-[11.5px] text-t3">
                      PNR: <strong className="font-mono text-tx">SKY7Q2</strong>
                    </span>
                  </div>
                </div>

                <Pill variant="success" className="text-[10px] font-bold">
                  {copy.screens.profile.nextTrip.statusConfirmed}
                </Pill>
              </div>

              {/* Route */}
              <div className="flex items-center justify-between pt-2 border-t border-ln">
                <div className="flex flex-col">
                  <span className="font-mono text-[18px] font-extrabold text-tx tabular-nums">
                    08:45
                  </span>
                  <span className="font-mono text-[12px] font-bold text-ia">
                    KHI (Karachi)
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-mono text-t3">
                  <div className="w-16 h-px bg-ln relative flex items-center justify-center">
                    <Plane className="w-3.5 h-3.5 text-ia" />
                  </div>
                  <span>12 Oct 2026</span>
                </div>

                <div className="flex flex-col text-end">
                  <span className="font-mono text-[18px] font-extrabold text-tx tabular-nums">
                    11:30
                  </span>
                  <span className="font-mono text-[12px] font-bold text-ia">
                    JED (Jeddah)
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-sb rounded-[12px] border border-ln text-[11.5px]">
                <span className="text-t3">{copy.screens.profile.nextTrip.terminal}</span>
                <span className="font-mono font-bold text-ia">Seat 14A · 14B</span>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* TRIPS SECTION WITH GRID / TIMELINE SEGMENTED TOGGLE                       */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-3 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-extrabold text-tx">
              {copy.screens.profile.tripsSection.heading}
            </span>
            <div className="w-36">
              <Segmented
                options={[
                  { value: 'grid', label: copy.screens.profile.tripsSection.gridTab, icon: <Grid className="w-3 h-3" /> },
                  { value: 'timeline', label: copy.screens.profile.tripsSection.timelineTab, icon: <ListFilter className="w-3 h-3" /> },
                ]}
                value={tripsTab}
                onChange={(val) => setTripsTab(val as 'grid' | 'timeline')}
              />
            </div>
          </div>

          {tripsTab === 'grid' ? (
            /* GRID VIEW */
            <div className="grid grid-cols-1 gap-3">
              {profileJourneys.map((journey) => (
                <div
                  key={journey.id}
                  className="w-full bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3 shadow-sm hover:border-ia/40 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-[15px] font-bold text-tx leading-tight">
                        {journey.title}
                      </h4>
                      <span className="text-[12px] text-t3 mt-0.5 block">
                        {journey.destination}
                      </span>
                    </div>
                    <Pill variant="neutral" className="text-[9.5px] font-bold">
                      {journey.badge}
                    </Pill>
                  </div>

                  <div className="flex items-center justify-between text-[12px] font-mono text-t3 pt-2 border-t border-ln">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-ia" />
                      <span>{journey.dates}</span>
                    </div>
                    <span className="font-bold text-tx">
                      Rs {journey.pricePKR.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* TIMELINE VIEW */
            <div className="flex flex-col gap-3">
              {profileJourneys.map((journey) => (
                <div
                  key={journey.id}
                  className="w-full bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13.5px] font-bold text-tx">
                      {journey.title}
                    </span>
                    <span className="text-[11px] font-mono text-t3">
                      {journey.dates.split('–')[0]}
                    </span>
                  </div>

                  <div className="p-2.5 bg-sb/50 rounded-[12px] border border-ln">
                    <RouteRail
                      origin={journey.origin}
                      destination={journey.destinationStop}
                      stops={journey.stops}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <Button
            variant="neutral"
            size="sm"
            className="w-full text-[12.5px] mt-1"
            onClick={() => navigate('/profile/archive')}
          >
            <Archive className="w-3.5 h-3.5 me-1.5" />
            {copy.screens.profile.tripsSection.archiveAction} →
          </Button>
        </div>

        {/* ========================================================================= */}
        {/* SAVED BOARDS & WISHLIST                                                   */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-2.5 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-extrabold text-tx">
              {copy.screens.profile.savedBoards.heading}
            </span>
            <button
              onClick={() => navigate('/discover')}
              className="text-[12px] font-bold text-ia hover:underline"
            >
              {copy.screens.profile.savedBoards.viewAll} →
            </button>
          </div>

          {savedPinsList.length > 0 ? (
            <div className="grid grid-cols-2 gap-2.5">
              {savedPinsList.slice(0, 4).map((pin) => (
                <div
                  key={pin.id}
                  onClick={() => navigate(`/discover/pin/${pin.id}`)}
                  className="relative rounded-[16px] overflow-hidden p-3 aspect-[1.25/1] flex flex-col justify-between cursor-pointer group shadow-sm border border-ln"
                  style={{ background: pin.gradientBackground }}
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white/80 bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {pin.country}
                    </span>
                    <Bookmark className="w-3.5 h-3.5 text-white fill-white" />
                  </div>
                  <div className="z-10">
                    <span className="text-[13px] font-extrabold text-white block leading-tight group-hover:text-aiq transition-colors">
                      {pin.title}
                    </span>
                    <span className="text-[10.5px] font-mono text-white/80 mt-0.5 block">
                      From Rs {pin.startingPricePKR.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-[16px] bg-sf border border-ln text-center flex flex-col items-center gap-1.5">
              <Bookmark className="w-6 h-6 text-t3" />
              <span className="text-[13px] font-bold text-tx">No saved boards yet</span>
              <span className="text-[11.5px] text-t3">
                Bookmark mountains, beaches & city breaks from Discover
              </span>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* DOCUMENTS WALLET SHORTCUT CARD                                            */}
        {/* ========================================================================= */}
        <div
          onClick={() => navigate('/profile/documents')}
          className="w-full bg-sf border border-ln rounded-[20px] p-4 flex items-center justify-between cursor-pointer hover:border-ia/50 transition-colors shadow-sm"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-[12px] bg-aiq/15 text-aiq flex items-center justify-center flex-shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-bold text-tx">
                  {copy.screens.profile.walletShortcut.title}
                </span>
                <Pill variant="brand" className="text-[9.5px] font-bold">
                  {travellers.length} CARDS
                </Pill>
              </div>
              <span className="text-[11.5px] text-t3">
                {copy.screens.profile.walletShortcut.encryptedStatus}
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-t3" />
        </div>

        {/* ========================================================================= */}
        {/* SETTINGS SHORTCUT CARD                                                    */}
        {/* ========================================================================= */}
        <div
          onClick={() => navigate('/profile/settings')}
          className="w-full bg-sf border border-ln rounded-[20px] p-4 flex items-center justify-between cursor-pointer hover:border-ia/50 transition-colors shadow-sm"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-[12px] bg-sb flex items-center justify-center text-tx flex-shrink-0">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[14px] font-bold text-tx block">
                {copy.screens.profile.settings.title}
              </span>
              <span className="text-[11.5px] text-t3">
                Theme toggle, notification preferences & logout
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-t3" />
        </div>
      </div>
    </div>
  );
};
