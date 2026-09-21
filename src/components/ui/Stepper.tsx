import React from 'react';
import { Minus, Plus } from 'lucide-react';

export interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const Stepper: React.FC<StepperProps> = ({
  value,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  disabled = false,
  className = '',
  ariaLabel = 'Value stepper',
}) => {
  const canDecrement = !disabled && value > min;
  const canIncrement = !disabled && value < max;

  const handleDecrement = () => {
    if (canDecrement) {
      onChange(Math.max(min, value - step));
    }
  };

  const handleIncrement = () => {
    if (canIncrement) {
      onChange(Math.min(max, value + step));
    }
  };

  return (
    <div
      aria-label={ariaLabel}
      className={`rounded-full border border-ln bg-sf inline-flex items-center p-1 select-none ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      <button
        type="button"
        disabled={!canDecrement}
        onClick={handleDecrement}
        aria-label="Decrease value"
        className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-tx hover:bg-sb active:scale-95 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
      >
        <Minus className="w-4 h-4" />
      </button>

      <span className="px-3 text-[15px] font-extrabold text-tx tabular-nums min-w-[36px] text-center">
        {value}
      </span>

      <button
        type="button"
        disabled={!canIncrement}
        onClick={handleIncrement}
        aria-label="Increase value"
        className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-tx hover:bg-sb active:scale-95 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
