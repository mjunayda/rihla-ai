import React from 'react';
import { Mic } from 'lucide-react';

export interface FABProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  listening?: boolean;
  icon?: React.ReactNode;
  ariaLabel?: string;
}

export const FAB: React.FC<FABProps> = ({
  listening = false,
  icon,
  ariaLabel = 'Floating action button',
  className = '',
  onClick,
  disabled,
  ...props
}) => {
  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Expanding cyan pulse rings when listening */}
      {listening && !disabled && (
        <>
          <span
            className="absolute inset-0 rounded-full border-2 border-aiq pointer-events-none animate-pulse-ring-1"
            aria-hidden="true"
          />
          <span
            className="absolute inset-0 rounded-full border-2 border-aiq pointer-events-none animate-pulse-ring-2"
            aria-hidden="true"
          />
        </>
      )}

      {/* 54px circle with gradient and brand shadow */}
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`relative z-10 w-[54px] h-[54px] rounded-full bg-grad shadow-brand flex items-center justify-center text-white cursor-pointer select-none transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        {...props}
      >
        {icon || <Mic className="w-6 h-6 text-white" />}
      </button>
    </div>
  );
};
