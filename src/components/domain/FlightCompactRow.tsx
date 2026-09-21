import React from 'react';
import { Flight } from '@/types';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/copy';

export interface FlightCompactRowProps {
  flight: Flight;
  selected?: boolean;
  onSelect?: () => void;
  onViewDetail?: () => void;
  className?: string;
}

export const FlightCompactRow: React.FC<FlightCompactRowProps> = ({
  flight,
  selected = false,
  onSelect,
  onViewDetail,
  className = '',
}) => {
  const isDirect = flight.outbound.stops === 0;

  return (
    <div
      onClick={onViewDetail}
      className={`group relative w-full p-3 rounded-[16px] bg-sf border transition-all cursor-pointer select-none ${
        selected
          ? 'border-ia ring-2 ring-ia/30 bg-ia/5'
          : 'border-ln hover:border-ls hover:bg-sb/30'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Left: Airline logo square & flight details */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {/* Airline Logo 26px gradient square */}
          <div
            className="w-[26px] h-[26px] min-w-[26px] min-h-[26px] rounded-[8px] flex items-center justify-center text-white font-extrabold text-[11px] leading-none select-none shadow-sm flex-shrink-0"
            style={{ background: flight.airline.gradient }}
            aria-label={flight.airline.name}
          >
            {flight.airline.code}
          </div>

          <div className="flex flex-col min-w-0 flex-1 text-start">
            {/* Times & route */}
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-mono text-[16px] font-extrabold text-tx tabular-nums">
                {flight.outbound.departureTime}
              </span>
              <span className="text-[12px] text-t3 font-medium">→</span>
              <span className="font-mono text-[14px] font-bold text-tx tabular-nums">
                {flight.outbound.arrivalTime}
              </span>
              {flight.outbound.nextDayArrival && (
                <span className="text-[9px] font-extrabold px-1 py-0.2 rounded-[4px] bg-wn-bg text-wn ms-0.5">
                  +1d
                </span>
              )}
              <span className="text-[11px] text-t3 font-medium ms-1">
                ({flight.outbound.duration})
              </span>
            </div>

            {/* Sub-line: Airline + flight number + stops + baggage tag */}
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <span className="text-[11.5px] font-medium text-t2 truncate max-w-[120px]">
                {flight.airline.name}
              </span>
              <span className="font-mono text-[11px] font-semibold text-t3 uppercase">
                {flight.outbound.flightNumber}
              </span>
              <span className="text-[10px] text-t3">·</span>
              <span
                className={`text-[10.5px] font-semibold ${
                  isDirect ? 'text-ok' : 'text-t2'
                }`}
              >
                {isDirect ? 'Non-stop' : `1 stop (${flight.outbound.stopAirport ?? 'DXB'})`}
              </span>
              {flight.hasCheckedBaggage ? (
                <Pill variant="neutral" className="text-[9px] px-1 py-0 font-medium">
                  {flight.baggage.split('+')[0]?.trim() || 'Checked'}
                </Pill>
              ) : (
                <Pill variant="warning" className="text-[9px] px-1 py-0 font-medium">
                  Hand-only
                </Pill>
              )}
            </div>
          </div>
        </div>

        {/* Right: Price & Select button */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="flex flex-col items-end text-end">
            <span className="font-mono text-[15px] font-extrabold text-tx tabular-nums leading-tight">
              PKR {flight.totalPricePKR.toLocaleString()}
            </span>
            <span className="text-[10.5px] text-t3 font-medium">
              total
            </span>
          </div>

          <Button
            variant={selected ? 'secondary' : 'primary'}
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.();
            }}
            className="min-w-[70px] px-2.5 text-[12px] h-[34px]"
          >
            {selected ? copy.domain.flightCard.selected : copy.domain.flightCard.select}
          </Button>
        </div>
      </div>
    </div>
  );
};
