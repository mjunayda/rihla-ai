import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Sparkles, Wrench, Plane, Ticket } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { bookedTrip } = useBookingStore();

  return (
    <div className="flex-1 flex flex-col bg-bg">
      <AppBar
        title={copy.screens.home.title}
        subtitle={copy.screens.home.subtitle}
        showBack={false}
        actions={
          <button
            type="button"
            onClick={() => navigate('/dev')}
            aria-label={copy.nav.dev}
            className="w-8 h-8 rounded-full bg-sb flex items-center justify-center text-tx hover:text-ia cursor-pointer"
          >
            <Wrench className="w-4 h-4" />
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* Booked Trip Card (SPEC §6 Flow E step 12 & Flow C system card) */}
        {bookedTrip ? (
          <div className="w-full flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
                Upcoming Journey
              </span>
              <Pill variant="success" className="text-[10px] font-bold">
                CONFIRMED ✓
              </Pill>
            </div>

            {/* Main Journey Card */}
            <div className="w-full bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3.5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-[10px] bg-grad-2 text-white flex items-center justify-center font-bold text-[13px] shadow-sm">
                    {bookedTrip.flight.airline.code}
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-tx block leading-tight">
                      {bookedTrip.flight.airline.name} · {bookedTrip.flight.outbound.flightNumber}
                    </span>
                    <span className="text-[11.5px] text-t3">
                      PNR: <strong className="font-mono text-tx">{bookedTrip.pnr}</strong> · 2 Adults
                    </span>
                  </div>
                </div>

                <div className="text-end">
                  <span className="font-mono text-[14px] font-bold text-tx tabular-nums block">
                    Rs {bookedTrip.totalPricePKR.toLocaleString()}
                  </span>
                  <span className="text-[10.5px] text-ok font-medium">Paid</span>
                </div>
              </div>

              {/* Route & Times */}
              <div className="flex items-center justify-between pt-2 border-t border-ln">
                <div className="flex flex-col">
                  <span className="font-mono text-[17px] font-extrabold text-tx tabular-nums">
                    {bookedTrip.flight.outbound.departureTime}
                  </span>
                  <span className="font-mono text-[12px] font-bold text-t3">
                    {bookedTrip.flight.outbound.departureAirport}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-mono text-t3">Non-stop</span>
                  <div className="w-24 h-px bg-ln relative flex items-center justify-center">
                    <Plane className="w-3.5 h-3.5 text-ia" />
                  </div>
                  <span className="text-[10px] font-mono text-t3">12 Oct 2026</span>
                </div>

                <div className="flex flex-col text-end">
                  <span className="font-mono text-[17px] font-extrabold text-tx tabular-nums">
                    {bookedTrip.flight.outbound.arrivalTime}
                  </span>
                  <span className="font-mono text-[12px] font-bold text-t3">
                    {bookedTrip.flight.outbound.arrivalAirport}
                  </span>
                </div>
              </div>

              {/* E-Tickets mini preview */}
              {bookedTrip.eTickets && bookedTrip.eTickets.length > 0 && (
                <div className="p-2.5 rounded-[12px] bg-sb border border-ln flex items-center justify-between text-[11.5px]">
                  <div className="flex items-center gap-2">
                    <Ticket className="w-4 h-4 text-ia flex-shrink-0" />
                    <span className="text-tx font-medium truncate max-w-[170px]">
                      {bookedTrip.eTickets[0]?.passengerName}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-ia">
                    {bookedTrip.eTickets[0]?.ticketNumber}
                  </span>
                </div>
              )}

              {/* Action */}
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigate('/profile')}
                className="w-full text-tx"
              >
                <span>View Full Itinerary in Profile</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-4">
            <EmptyState
              icon={<Home className="w-8 h-8 text-ia" />}
              heading={copy.screens.home.emptyHeading}
              body={copy.screens.home.emptyBody}
              cta={
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => navigate('/discover')}
                  className="min-w-[160px]"
                >
                  <Sparkles className="w-4 h-4 me-2" />
                  {copy.screens.home.emptyCta}
                </Button>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};
