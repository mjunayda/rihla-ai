import React from 'react';
import { copy } from '@/copy';

export type LogoMarkSize = 'sm' | 'md' | 'lg' | 'display';
export type WordmarkPosition = 'bottom' | 'side';

export interface LogoMarkProps {
  showWordmark?: boolean;
  wordmarkPosition?: WordmarkPosition;
  size?: LogoMarkSize;
  className?: string;
  id?: string;
}

export const LogoMark: React.FC<LogoMarkProps> = ({
  showWordmark = true,
  wordmarkPosition = 'bottom',
  size = 'md',
  className = '',
  id,
}) => {
  // Proportional height & width for Rihla SVG mark (viewBox: 384 x 225.01 ~ 1.7:1 ratio)
  const markDimensions: Record<LogoMarkSize, { width: number; height: number; imgClass: string }> = {
    sm: { width: 34, height: 20, imgClass: 'h-5 w-auto' },
    md: { width: 48, height: 28, imgClass: 'h-7 w-auto' },
    lg: { width: 68, height: 40, imgClass: 'h-10 w-auto' },
    display: { width: 110, height: 64, imgClass: 'h-16 w-auto' },
  };

  // Wordmark sizes for "RIHLA AI"
  const wordmarkSizes: Record<LogoMarkSize, string> = {
    sm: 'text-[8.5px] tracking-[0.22em]',
    md: 'text-[11px] tracking-[0.26em]',
    lg: 'text-[13px] tracking-[0.3em]',
    display: 'text-[15px] tracking-[0.35em]',
  };

  const isSide = wordmarkPosition === 'side';
  const currentDim = markDimensions[size];

  return (
    <div
      id={id}
      className={`inline-flex ${
        isSide ? 'flex-row items-center gap-2.5' : 'flex-col items-center gap-1.5'
      } select-none ${className}`}
      aria-label="Rihla AI"
    >
      {/* Official Transparent Rihla Arabic Mark SVG */}
      <img
        src="/rihla-transparent.svg"
        alt="رحلة"
        width={currentDim.width}
        height={currentDim.height}
        className={`${currentDim.imgClass} object-contain select-none drop-shadow-xs`}
        draggable={false}
      />

      {/* Optional Spaced Wordmark: RIHLA AI */}
      {showWordmark && (
        <span
          className={`font-extrabold text-tx uppercase select-none opacity-90 ${wordmarkSizes[size]}`}
        >
          {copy.domain.logoMark.wordmark}
        </span>
      )}
    </div>
  );
};
