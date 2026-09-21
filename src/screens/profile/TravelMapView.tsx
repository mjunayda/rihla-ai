import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Calendar, X, Sparkles, Plane } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { copy } from '@/copy';

export interface MapCityPin {
  id: string;
  name: string;
  country: string;
  isDomestic: boolean;
  isHome?: boolean;
  coords: { x: number; y: number }; // Percentage on canvas (0..100)
  distanceKm: number;
  visits: number;
  lastVisited: string;
  highlight: string;
  gradient: string;
}

export const mockCityPins: MapCityPin[] = [
  // Domestic
  {
    id: 'pin-lhe',
    name: 'Lahore',
    country: 'Pakistan',
    isDomestic: true,
    isHome: true,
    coords: { x: 58, y: 44 },
    distanceKm: 0,
    visits: 12,
    lastVisited: 'Home Base',
    highlight: 'Badshahi Mosque, Walled City & Food Street',
    gradient: 'from-purple-600 to-indigo-600',
  },
  {
    id: 'pin-isb',
    name: 'Islamabad',
    country: 'Pakistan',
    isDomestic: true,
    coords: { x: 57, y: 40 },
    distanceKm: 275,
    visits: 6,
    lastVisited: 'Aug 2026',
    highlight: 'Margalla Hills & Faisal Mosque sunset trails',
    gradient: 'from-indigo-600 to-cyan-500',
  },
  {
    id: 'pin-khi',
    name: 'Karachi',
    country: 'Pakistan',
    isDomestic: true,
    coords: { x: 54, y: 52 },
    distanceKm: 1025,
    visits: 5,
    lastVisited: 'May 2026',
    highlight: 'Clifton Beach, Kolachi & Port Grand breeze',
    gradient: 'from-blue-600 to-cyan-400',
  },
  {
    id: 'pin-hnz',
    name: 'Hunza Valley',
    country: 'Pakistan',
    isDomestic: true,
    coords: { x: 59, y: 35 },
    distanceKm: 610,
    visits: 2,
    lastVisited: 'Oct 2025',
    highlight: 'Attabad Lake, Passu Cones & Baltit Fort',
    gradient: 'from-fuchsia-600 to-purple-600',
  },
  {
    id: 'pin-skd',
    name: 'Skardu',
    country: 'Pakistan',
    isDomestic: true,
    coords: { x: 61, y: 37 },
    distanceKm: 580,
    visits: 2,
    lastVisited: 'Jul 2025',
    highlight: 'Sarfaranga Cold Desert & Upper Kachura Lake',
    gradient: 'from-purple-700 to-pink-600',
  },
  {
    id: 'pin-glt',
    name: 'Gilgit',
    country: 'Pakistan',
    isDomestic: true,
    coords: { x: 58, y: 37 },
    distanceKm: 520,
    visits: 3,
    lastVisited: 'Oct 2025',
    highlight: 'Gateway to K2 & Karakoram Highway',
    gradient: 'from-violet-600 to-blue-600',
  },

  // International
  {
    id: 'pin-dxb',
    name: 'Dubai',
    country: 'United Arab Emirates',
    isDomestic: false,
    coords: { x: 44, y: 53 },
    distanceKm: 1980,
    visits: 4,
    lastVisited: 'Nov 2025',
    highlight: 'Burj Khalifa, Al Seef Creek & Desert Safari',
    gradient: 'from-amber-500 to-rose-500',
  },
  {
    id: 'pin-jed',
    name: 'Jeddah',
    country: 'Saudi Arabia',
    isDomestic: false,
    coords: { x: 32, y: 55 },
    distanceKm: 3590,
    visits: 2,
    lastVisited: 'Dec 2025',
    highlight: 'Al Balad historic district & Red Sea Corniche',
    gradient: 'from-emerald-600 to-teal-500',
  },
  {
    id: 'pin-makkah',
    name: 'Makkah',
    country: 'Saudi Arabia',
    isDomestic: false,
    coords: { x: 33, y: 56 },
    distanceKm: 3520,
    visits: 2,
    lastVisited: 'Dec 2025',
    highlight: 'Masjid al-Haram & Holy Kaaba Umrah journey',
    gradient: 'from-teal-600 to-emerald-700',
  },
  {
    id: 'pin-madinah',
    name: 'Madinah',
    country: 'Saudi Arabia',
    isDomestic: false,
    coords: { x: 31, y: 52 },
    distanceKm: 3410,
    visits: 2,
    lastVisited: 'Dec 2025',
    highlight: 'Al-Masjid an-Nabawi serene courtyard umbrellas',
    gradient: 'from-emerald-500 to-cyan-600',
  },
  {
    id: 'pin-ist',
    name: 'Istanbul',
    country: 'Turkey',
    isDomestic: false,
    coords: { x: 28, y: 32 },
    distanceKm: 3950,
    visits: 2,
    lastVisited: 'Sep 2024',
    highlight: 'Bosphorus ferry, Hagia Sophia & Galata Tower',
    gradient: 'from-indigo-600 to-purple-600',
  },
  {
    id: 'pin-bak',
    name: 'Baku',
    country: 'Azerbaijan',
    isDomestic: false,
    coords: { x: 42, y: 34 },
    distanceKm: 2780,
    visits: 1,
    lastVisited: 'May 2024',
    highlight: 'Flame Towers, Caspian Boulevard & Old City Icherisheher',
    gradient: 'from-sky-500 to-blue-600',
  },
  {
    id: 'pin-bkk',
    name: 'Bangkok',
    country: 'Thailand',
    isDomestic: false,
    coords: { x: 80, y: 64 },
    distanceKm: 3910,
    visits: 1,
    lastVisited: 'Jan 2024',
    highlight: 'Wat Arun temple & Chao Phraya river longtails',
    gradient: 'from-rose-500 to-amber-500',
  },
  {
    id: 'pin-mct',
    name: 'Muscat',
    country: 'Oman',
    isDomestic: false,
    coords: { x: 47, y: 55 },
    distanceKm: 1820,
    visits: 1,
    lastVisited: 'Nov 2023',
    highlight: 'Sultan Qaboos Grand Mosque & Mutrah Corniche',
    gradient: 'from-teal-500 to-blue-600',
  },
];

export const TravelMapView: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'domestic' | 'international'>('all');
  const [selectedPin, setSelectedPin] = useState<MapCityPin | null>(mockCityPins[0] ?? null);

  const filteredPins = mockCityPins.filter((pin) => {
    if (filter === 'domestic') return pin.isDomestic;
    if (filter === 'international') return !pin.isDomestic;
    return true;
  });

  return (
    <div className="flex-1 flex flex-col bg-bg h-full min-h-screen">
      <AppBar
        title={copy.screens.profile.mapView.title}
        subtitle={`${filteredPins.length} ${copy.screens.profile.mapView.visitedPins || 'locations pinned'}`}
        showBack={true}
        onBack={() => navigate(-1)}
      />

      {/* Filter Chips Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-sf border-b border-ln overflow-x-auto no-scrollbar">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors ${
            filter === 'all'
              ? 'bg-ia text-white'
              : 'bg-sb text-tx border border-ln hover:border-ia/40'
          }`}
        >
          {copy.screens.profile.mapView.filterAll}
        </button>
        <button
          onClick={() => setFilter('domestic')}
          className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors ${
            filter === 'domestic'
              ? 'bg-ia text-white'
              : 'bg-sb text-tx border border-ln hover:border-ia/40'
          }`}
        >
          {copy.screens.profile.mapView.filterDomestic}
        </button>
        <button
          onClick={() => setFilter('international')}
          className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors ${
            filter === 'international'
              ? 'bg-ia text-white'
              : 'bg-sb text-tx border border-ln hover:border-ia/40'
          }`}
        >
          {copy.screens.profile.mapView.filterIntl}
        </button>
      </div>

      {/* Stylized Canvas Map Area */}
      <div className="flex-1 relative overflow-hidden bg-gradient-to-b from-sf via-bg to-sf flex items-center justify-center p-2">
        {/* Subtle grid lines */}
        <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.1] bg-[radial-gradient(circle_at_1px_1px,var(--tx)_1px,transparent_0)] [background-size:24px_24px] pointer-events-none" />

        {/* World Latitude / Longitude stylized rings */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
          <circle cx="55%" cy="45%" r="38%" stroke="var(--ia)" strokeWidth="1" strokeDasharray="4 8" fill="none" />
          <circle cx="55%" cy="45%" r="60%" stroke="var(--ln)" strokeWidth="1" strokeDasharray="6 10" fill="none" />
          <line x1="10%" y1="45%" x2="95%" y2="45%" stroke="var(--ln)" strokeWidth="1" strokeDasharray="3 6" />
          <line x1="55%" y1="10%" x2="55%" y2="90%" stroke="var(--ln)" strokeWidth="1" strokeDasharray="3 6" />
        </svg>

        {/* Flight Route lines from Lahore (58%, 44%) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--ia)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="var(--aiq)" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          {filteredPins
            .filter((p) => !p.isHome)
            .map((pin) => (
              <path
                key={`route-${pin.id}`}
                d={`M 58 44 Q ${(58 + pin.coords.x) / 2} ${((44 + pin.coords.y) / 2) - 8} ${pin.coords.x} ${pin.coords.y}`}
                stroke="url(#routeGlow)"
                strokeWidth="1.2"
                strokeDasharray="2 3"
                fill="none"
                vectorEffect="non-scaling-stroke"
                className="opacity-60"
              />
            ))}
        </svg>

        {/* Interactive Labeled Pins */}
        {filteredPins.map((pin) => {
          const isSelected = selectedPin?.id === pin.id;
          return (
            <div
              key={pin.id}
              onClick={() => setSelectedPin(pin)}
              style={{
                insetInlineStart: `${pin.coords.x}%`,
                top: `${pin.coords.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute z-20 cursor-pointer flex flex-col items-center group focus:outline-none"
            >
              {/* Pin Icon / Dot */}
              <div
                className={`relative flex items-center justify-center transition-all ${
                  isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                }`}
              >
                {pin.isHome ? (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-ia to-aiq p-[2px] shadow-lg">
                    <div className="w-full h-full rounded-full bg-sf flex items-center justify-center text-[13px]">
                      🇵🇰
                    </div>
                  </div>
                ) : (
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                      isSelected
                        ? 'bg-ia border-white text-white shadow-[0_0_12px_var(--ia)]'
                        : 'bg-sf border-ia text-ia'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                )}

                {/* Pulse Ring for selected */}
                {isSelected && (
                  <div className="absolute inset-0 rounded-full border-2 border-ia animate-ping pointer-events-none" />
                )}
              </div>

              {/* Pin Label */}
              <div
                className={`mt-1 px-2 py-0.5 rounded-full text-[10.5px] font-bold whitespace-nowrap transition-all shadow-sm ${
                  isSelected
                    ? 'bg-tx text-bg scale-105'
                    : 'bg-sf/90 text-tx border border-ln'
                }`}
              >
                {pin.name}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected City Detail Bottom Card */}
      {selectedPin && (
        <div className="p-4 bg-sf border-t border-ln shadow-lg animate-in slide-in-from-bottom duration-200">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-10 h-10 rounded-[12px] bg-gradient-to-br ${selectedPin.gradient} text-white flex items-center justify-center font-bold text-[14px] shadow-sm`}
              >
                {selectedPin.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[17px] font-extrabold text-tx leading-tight">
                    {selectedPin.name}
                  </h3>
                  {selectedPin.isHome ? (
                    <Pill variant="brand" className="text-[10px] font-bold">
                      HOME BASE
                    </Pill>
                  ) : (
                    <Pill variant="neutral" className="text-[10px] font-bold">
                      {selectedPin.country}
                    </Pill>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[12px] text-t3 mt-0.5">
                  <span className="flex items-center gap-1 font-mono font-medium">
                    <Navigation className="w-3 h-3 text-ia" />
                    {selectedPin.isHome
                      ? 'Origin Airport (LHE)'
                      : `${selectedPin.distanceKm.toLocaleString()} km from LHE`}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-t3" />
                    {selectedPin.lastVisited}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedPin(null)}
              className="w-7 h-7 rounded-full bg-sb flex items-center justify-center text-t3 hover:text-tx"
              aria-label="Close detail"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[13px] text-t2 leading-snug mb-3.5 bg-sb/50 p-2.5 rounded-[10px] border border-ln">
            <Sparkles className="w-3.5 h-3.5 text-ia inline me-1.5 -mt-0.5" />
            {selectedPin.highlight}
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              className="flex-1 text-[13px]"
              onClick={() => navigate('/rihla')}
            >
              <Plane className="w-4 h-4 me-1.5" />
              Search Flights to {selectedPin.name}
            </Button>
            <Button
              variant="neutral"
              size="sm"
              className="text-[13px]"
              onClick={() => navigate('/discover')}
            >
              Discover
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
