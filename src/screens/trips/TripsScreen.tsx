import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Bell, Calendar, ShieldCheck, Star, Sparkles } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { Avatar } from '@/components/ui/Avatar';
import { Pill } from '@/components/ui/Pill';
import { RouteRail } from '@/components/domain/RouteRail';
import { SeatsIndicator } from '@/components/domain/SeatsIndicator';
import { copy } from '@/copy';
import { useTripsStore } from '@/store/useTripsStore';

export const TripsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { trips, getPendingRequestsCount } = useTripsStore();
  const pendingCount = getPendingRequestsCount();

  const [activeFilter, setActiveFilter] = useState<'all' | 'road' | 'flight'>('all');

  const filteredTrips = trips.filter((trip) => {
    if (activeFilter === 'road') {
      return !trip.destination.includes('DXB') && !trip.destination.includes('IST');
    }
    if (activeFilter === 'flight') {
      return trip.destination.includes('DXB') || trip.destination.includes('IST');
    }
    return true;
  });

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx pb-20">
      <AppBar
        title={copy.screens.trips.title}
        subtitle={copy.screens.trips.subtitle}
        showBack={false}
        actions={
          <div className="flex items-center gap-1.5">
            {/* Host Requests Action Button */}
            <button
              id="host-requests-btn"
              type="button"
              onClick={() => navigate('/trips/requests')}
              className="relative p-2 rounded-xl bg-sb border border-ln text-tx hover:border-ia transition-colors flex items-center justify-center cursor-pointer"
              title={copy.screens.trips.hostRequestsBadge}
              aria-label={copy.screens.trips.hostRequestsBadge}
            >
              <Bell className="w-4 h-4 text-ia" />
              {pendingCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-er text-white text-[9.5px] font-mono font-bold flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </button>

            {/* Create Trip CTA */}
            <Button
              id="browse-create-trip-btn"
              variant="primary"
              size="sm"
              onClick={() => navigate('/trips/create')}
              className="px-3"
            >
              <Plus className="w-3.5 h-3.5 me-1" />
              {copy.screens.trips.createTripCta}
            </Button>
          </div>
        }
      />

      {/* Filter Chips row */}
      <div className="px-4 py-2.5 flex items-center gap-2 overflow-x-auto border-b border-ln bg-sf/50 backdrop-blur-sm">
        <FilterChip
          selected={activeFilter === 'all'}
          onClick={() => setActiveFilter('all')}
        >
          {copy.screens.trips.filterAll}
        </FilterChip>
        <FilterChip
          selected={activeFilter === 'road'}
          onClick={() => setActiveFilter('road')}
        >
          {copy.screens.trips.filterRoad}
        </FilterChip>
        <FilterChip
          selected={activeFilter === 'flight'}
          onClick={() => setActiveFilter('flight')}
        >
          {copy.screens.trips.filterFlight}
        </FilterChip>

        {pendingCount > 0 && (
          <button
            type="button"
            onClick={() => navigate('/trips/requests')}
            className="ms-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ia/10 border border-ia/30 text-ia text-[11px] font-bold cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>{pendingCount} Host Requests</span>
          </button>
        )}
      </div>

      {/* Trips list */}
      <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
        {filteredTrips.map((trip) => {
          const originNode = {
            name: trip.origin,
          };
          const destNode = {
            name: trip.destination,
          };
          // Show up to 2 intermediate stops on browse card for brevity
          const stopsNodes = trip.routeStops
            .filter((s) => s !== trip.origin && s !== trip.destination)
            .slice(0, 2)
            .map((stop) => ({ name: stop }));

          return (
            <div
              key={trip.id}
              id={`trip-card-${trip.id}`}
              onClick={() => navigate(`/trips/${trip.id}`)}
              className="bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3.5 shadow-sm hover:border-ia/50 transition-all cursor-pointer group"
            >
              {/* Trip Header: Title & Dates */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col">
                  <h3 className="text-[15.5px] font-bold text-tx group-hover:text-ia transition-colors leading-tight">
                    {trip.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[12px] font-mono text-t3 mt-1">
                    <Calendar className="w-3.5 h-3.5 text-ia" />
                    <span>{trip.dates}</span>
                  </div>
                </div>

                {trip.isFull ? (
                  <Pill variant="neutral" className="text-[10px] font-bold">
                    FULL
                  </Pill>
                ) : (
                  <Pill variant="brand" className="text-[10px] font-bold">
                    {trip.availableSeats} SEATS LEFT
                  </Pill>
                )}
              </div>

              {/* RouteRail: Origin -> Stops -> Destination */}
              <div className="py-1">
                <RouteRail
                  origin={originNode}
                  destination={destNode}
                  stops={stopsNodes}
                />
              </div>

              {/* Divider */}
              <div className="border-t border-ln" />

              {/* Footer: Host Card & SeatsIndicator & Cost */}
              <div className="flex items-center justify-between">
                {/* Host Info */}
                <div className="flex items-center gap-2">
                  <Avatar
                    initials={trip.host.initials}
                    size="sm"
                    gradientVariant={trip.host.gradientVariant}
                  />
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                      <span className="text-[13px] font-bold text-tx">
                        {trip.host.name}
                      </span>
                      {trip.host.verified && (
                        <div
                          className="w-3.5 h-3.5 rounded-full bg-ok-bg text-ok flex items-center justify-center"
                          title="Verified Captain"
                        >
                          <ShieldCheck className="w-2.5 h-2.5" />
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-t3 font-mono">
                      <div className="flex items-center text-wn">
                        <Star className="w-2.5 h-2.5 fill-wn" />
                        <span className="ms-0.5">{trip.host.rating.toFixed(2)}</span>
                      </div>
                      <span>·</span>
                      <span>{trip.host.tripsCompleted} {copy.screens.trips.tripCompletedSuffix}</span>
                    </div>
                  </div>
                </div>

                {/* Per-Person Cost & Seats */}
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono text-[16px] font-black text-ia tabular-nums">
                      PKR {trip.perPersonCostPKR.toLocaleString()}
                    </span>
                  </div>
                  <SeatsIndicator
                    totalSeats={trip.totalSeats}
                    filledSeats={trip.filledSeats}
                    label={
                      trip.isFull
                        ? copy.screens.trips.fullWaitlistLabel
                        : `${trip.availableSeats} ${copy.screens.trips.availableSeatsSuffix}`
                    }
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
