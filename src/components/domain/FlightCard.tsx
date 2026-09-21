import React, { useState, useEffect } from 'react';
import { Clock, Plane } from 'lucide-react';
import { Flight } from '@/types';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/copy';

export interface FlightCardProps {
  flight?: Flight;
  airlineName?: string;
  airlineCode?: string;
  airlineGradient?: string;
  reasonBadges?: string[];
  departureTime?: string;
  departureAirport?: string;
  departureCity?: string;
  arrivalTime?: string;
  arrivalAirport?: string;
  arrivalCity?: string;
  nextDayArrival?: boolean;
  duration?: string;
  stops?: number | string;
  totalPricePKR?: number;
  pricePerPersonPKR?: number;
  priceUnitLabel?: string;
  secondsLeft?: number;
  selected?: boolean;
  onSelect?: () => void;
  onViewDetail?: () => void;
  className?: string;
  id?: string;
}

export const FlightCard: React.FC<FlightCardProps> = ({
  flight,
  airlineName = flight?.airline.name ?? 'Airblue',
  airlineCode = flight?.airline.code ?? 'PA',
  airlineGradient = flight?.airline.gradient ?? 'var(--grad-2)',
  reasonBadges = flight?.selectionReason ? [flight.selectionReason] : [copy.domain.flightCard.nonStop],
  departureTime = flight?.outbound.departureTime ?? '08:30',
  departureAirport = flight?.outbound.departureAirport ?? flight?.origin ?? 'KHI',
  departureCity = flight?.outbound.departureCity,
  arrivalTime = flight?.outbound.arrivalTime ?? '11:45',
  arrivalAirport = flight?.outbound.arrivalAirport ?? flight?.destination ?? 'JED',
  arrivalCity = flight?.outbound.arrivalCity,
  nextDayArrival = flight?.outbound.nextDayArrival ?? false,
  duration = flight?.outbound.duration ?? '4h 15m',
  stops = flight?.outbound.stops ?? 0,
  totalPricePKR = flight?.totalPricePKR ?? 58400,
  priceUnitLabel = copy.domain.flightCard.perPerson,
  secondsLeft = flight?.quoteExpirySeconds ?? 840,
  selected = false,
  onSelect,
  onViewDetail,
  className = '',
  id,
}) => {
  // Live quote-expiry countdown: ticks every second from secondsLeft prop
  const [currentSeconds, setCurrentSeconds] = useState(secondsLeft);

  useEffect(() => {
    setCurrentSeconds(secondsLeft);
  }, [secondsLeft]);

  useEffect(() => {
    if (currentSeconds <= 0) return;

    const timer = setInterval(() => {
      setCurrentSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [currentSeconds]);

  // Format MM:SS
  const minutes = Math.floor(currentSeconds / 60);
  const seconds = currentSeconds % 60;
  const formattedCountdown = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const formatStopsText = (s: number | string) => {
    if (typeof s === 'string') return s;
    if (s === 0) return copy.domain.flightCard.nonStop;
    if (s === 1) return copy.domain.flightCard.oneStop;
    return `${s} ${copy.domain.flightCard.stopsSuffix}`;
  };

  const formattedPrice = `PKR ${totalPricePKR.toLocaleString()}`;

  return (
    <div
      id={id}
      onClick={onViewDetail}
      className={`bg-sf rounded-[18px] border transition-all ${
        selected ? 'border-ia ring-2 ring-ia/30' : 'border-ln hover:border-ls'
      } p-4 flex flex-col gap-3 ${onViewDetail ? 'cursor-pointer hover:shadow-sm' : ''} ${className}`}
    >
      {/* Header: Airline tile + Name + Reason Badges */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          {/* Airline Tile: 26px, gradient fill, 2-letter code */}
          <div
            className="w-[26px] h-[26px] min-w-[26px] min-h-[26px] rounded-[8px] flex items-center justify-center text-white font-extrabold text-[11px] leading-none select-none shadow-sm"
            style={{ background: airlineGradient }}
            aria-label={airlineName}
          >
            {airlineCode}
          </div>
          <span className="text-[15px] font-bold text-tx tracking-tight truncate max-w-[140px]">
            {airlineName}
          </span>
        </div>

        {/* Reason badges */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {reasonBadges.map((badge, idx) => (
            <Pill key={idx} variant="ai" className="text-[9.5px] px-1.5 py-0.5">
              {badge}
            </Pill>
          ))}
        </div>
      </div>

      {/* Route Grid */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-1">
        {/* Departure */}
        <div className="flex flex-col items-start">
          <div className="text-[21px] font-extrabold font-mono text-tx tabular-nums leading-tight">
            {departureTime}
          </div>
          <div className="text-[13px] font-bold font-mono text-t3 uppercase tracking-wider">
            {departureAirport}
          </div>
          {departureCity && (
            <div className="text-[11px] text-t3 truncate max-w-[80px]">{departureCity}</div>
          )}
        </div>

        {/* Center: duration, stops, horizontal line with plane dot */}
        <div className="flex flex-col items-center justify-center px-2 min-w-[110px]">
          <span className="text-[11px] font-medium text-t3 mb-1">{duration}</span>
          <div className="relative w-full flex items-center justify-center my-0.5">
            {/* Horizontal line */}
            <div className="w-full h-[1.5px] bg-ln" />
            {/* Plane dot center */}
            <div className="absolute w-5 h-5 rounded-full bg-sb border border-ln flex items-center justify-center">
              <Plane className="w-2.5 h-2.5 text-ia transform rotate-90" />
            </div>
          </div>
          <span className="text-[11px] font-semibold text-t2 mt-1">
            {formatStopsText(stops)}
          </span>
        </div>

        {/* Arrival */}
        <div className="flex flex-col items-end">
          <div className="flex items-center text-[21px] font-extrabold font-mono text-tx tabular-nums leading-tight">
            <span>{arrivalTime}</span>
            {nextDayArrival && (
              <span className="text-[10px] font-extrabold px-1 py-0.2 rounded-[4px] bg-wn-bg text-wn ms-1 select-none">
                {copy.domain.flightCard.overnightBadge}
              </span>
            )}
          </div>
          <div className="text-[13px] font-bold font-mono text-t3 uppercase tracking-wider">
            {arrivalAirport}
          </div>
          {arrivalCity && (
            <div className="text-[11px] text-t3 truncate max-w-[80px]">{arrivalCity}</div>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="h-[1px] bg-ln w-full my-0.5" />

      {/* Footer: total price (19/800) + "per person" + live quote-expiry countdown + Select button */}
      <div className="flex items-center justify-between gap-3 pt-1">
        {/* Price & Expiry */}
        <div className="flex flex-col items-start">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[19px] font-extrabold font-mono text-tx tabular-nums leading-none">
              {formattedPrice}
            </span>
            <span className="text-[11.5px] text-t3 font-medium">
              {priceUnitLabel}
            </span>
          </div>

          {/* Live quote-expiry countdown */}
          <div className="flex items-center gap-1 text-[11.5px] font-mono text-wn font-semibold mt-1">
            <Clock className="w-3 h-3 text-wn flex-shrink-0 animate-pulse" />
            <span>
              {copy.domain.flightCard.expiresIn}{' '}
              <span className="tabular-nums font-bold">{formattedCountdown}</span>
            </span>
          </div>
        </div>

        {/* Select Button */}
        <Button
          variant={selected ? 'secondary' : 'primary'}
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.();
          }}
          className="flex-shrink-0 min-w-[84px]"
        >
          {selected ? copy.domain.flightCard.selected : copy.domain.flightCard.select}
        </Button>
      </div>
    </div>
  );
};
