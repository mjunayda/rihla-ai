import React from 'react';
import { copy } from '@/copy';

export interface SeatsIndicatorProps {
  totalSeats: number;
  filledSeats: number;
  showLabel?: boolean;
  label?: string;
  className?: string;
}

export const SeatsIndicator: React.FC<SeatsIndicatorProps> = ({
  totalSeats,
  filledSeats,
  showLabel = true,
  label,
  className = '',
}) => {
  const safeTotal = Math.max(1, totalSeats);
  const safeFilled = Math.min(Math.max(0, filledSeats), safeTotal);
  const availableSeats = safeTotal - safeFilled;

  // Build array of seat states
  const seats = Array.from({ length: safeTotal }, (_, i) => i < safeFilled);

  const defaultLabel =
    availableSeats === 0
      ? copy.domain.seatsIndicator.full
      : `${availableSeats} ${copy.domain.seatsIndicator.available}`;

  return (
    <div
      className={`inline-flex items-center gap-2 select-none ${className}`}
      role="group"
      aria-label={`${safeFilled} of ${safeTotal} ${copy.domain.seatsIndicator.seatsFilled}`}
    >
      {/* 8x8 r3 squares: filled = accent (ia), free = ln */}
      <div className="flex items-center gap-1">
        {seats.map((isFilled, idx) => (
          <div
            key={idx}
            className={`w-2 h-2 rounded-[3px] transition-colors ${
              isFilled ? 'bg-ia' : 'bg-ln'
            }`}
            title={isFilled ? 'Occupied seat' : 'Available seat'}
          />
        ))}
      </div>

      {showLabel && (
        <span className="text-[11.5px] font-medium text-t3 font-mono tabular-nums">
          {label ?? defaultLabel}
        </span>
      )}
    </div>
  );
};
