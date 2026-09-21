import React from 'react';
import { User, Settings, Plane, Ticket, Calendar } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export const ProfileScreen: React.FC = () => {
  const { bookedTrip, bookedTrips } = useBookingStore();
  const tripsToDisplay = bookedTrip ? [bookedTrip] : bookedTrips;

  return (
    <div className="flex-1 flex flex-col bg-bg">
      <AppBar
        title={copy.screens.profile.title}
        subtitle={copy.screens.profile.subtitle}
        showBack={false}
      />
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* Upcoming Trips Section (SPEC §6 Flow F & Flow E step 12) */}
        {tripsToDisplay.length > 0 ? (
          <div className="w-full flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
                Upcoming Trips ({tripsToDisplay.length})
              </span>
              <Pill variant="brand" className="text-[10px] font-bold">
                VERIFIED TICKET
              </Pill>
            </div>

            {tripsToDisplay.map((trip) => (
              <div
                key={trip.id}
                className="w-full bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3.5 shadow-sm"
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
                    CONFIRMED ✓
                  </Pill>
                </div>

                {/* Route Rail / Details */}
                <div className="flex items-center justify-between pt-2 border-t border-ln">
                  <div className="flex flex-col">
                    <span className="font-mono text-[17px] font-extrabold text-tx tabular-nums">
                      {trip.flight.outbound.departureTime}
                    </span>
                    <span className="font-mono text-[12px] font-bold text-t3">
                      {trip.flight.outbound.departureAirport}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-mono text-t3">Non-stop</span>
                    <div className="w-24 h-px bg-ln relative flex items-center justify-center">
                      <Plane className="w-3.5 h-3.5 text-ia" />
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-mono text-t3">
                      <Calendar className="w-3 h-3" />
                      <span>12 Oct 2026</span>
                    </div>
                  </div>

                  <div className="flex flex-col text-end">
                    <span className="font-mono text-[17px] font-extrabold text-tx tabular-nums">
                      {trip.flight.outbound.arrivalTime}
                    </span>
                    <span className="font-mono text-[12px] font-bold text-t3">
                      {trip.flight.outbound.arrivalAirport}
                    </span>
                  </div>
                </div>

                {/* Per-Passenger E-Tickets (Mono per Requirement 4) */}
                <div className="flex flex-col gap-1.5 pt-1">
                  <span className="text-[10.5px] font-bold text-t3 uppercase tracking-wider">
                    E-Ticket Numbers (Issued)
                  </span>
                  {trip.eTickets.map((etk) => (
                    <div
                      key={etk.ticketNumber}
                      className="flex items-center justify-between p-2 rounded-[10px] bg-sb border border-ln text-[11.5px]"
                    >
                      <div className="flex items-center gap-2">
                        <Ticket className="w-3.5 h-3.5 text-ia flex-shrink-0" />
                        <span className="font-medium text-tx uppercase truncate max-w-[170px]">
                          {etk.passengerName}
                        </span>
                      </div>
                      <span className="font-mono font-bold text-ia tabular-nums">
                        {etk.ticketNumber}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer details */}
                <div className="flex items-center justify-between pt-2 border-t border-ln text-[12px]">
                  <span className="text-t3">Total fare paid:</span>
                  <span className="font-mono font-bold text-tx">
                    Rs {trip.totalPricePKR.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-4">
            <EmptyState
              icon={<User className="w-8 h-8 text-ia" />}
              heading={copy.screens.profile.emptyHeading}
              body={copy.screens.profile.emptyBody}
              cta={
                <Button
                  variant="primary"
                  size="md"
                  className="min-w-[160px]"
                >
                  <Settings className="w-4 h-4 me-2" />
                  {copy.screens.profile.emptyCta}
                </Button>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};
