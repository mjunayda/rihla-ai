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
  // Font sizes for Arabic "رحلة" in Tajawal 700
  const arabicSizes: Record<LogoMarkSize, string> = {
    sm: 'text-[22px]',
    md: 'text-[32px]',
    lg: 'text-[44px]',
    display: 'text-[64px]',
  };

  // Wordmark sizes for "RIHLA AI"
  const wordmarkSizes: Record<LogoMarkSize, string> = {
    sm: 'text-[8.5px] tracking-[0.22em]',
    md: 'text-[11px] tracking-[0.26em]',
    lg: 'text-[13px] tracking-[0.3em]',
    display: 'text-[16px] tracking-[0.35em]',
  };

  const isSide = wordmarkPosition === 'side';

  return (
    <div
      id={id}
      className={`inline-flex ${
        isSide ? 'flex-row items-center gap-3' : 'flex-col items-center gap-0.5'
      } select-none ${className}`}
      aria-label="Rihla AI"
    >
      {/* Arabic Mark: رحلة in Tajawal 700 with Brand Gradient Fill */}
      <span
        className={`font-tajawal font-bold leading-none bg-grad bg-clip-text text-transparent drop-shadow-xs ${arabicSizes[size]}`}
        style={{
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {copy.domain.logoMark.arabicMark}
      </span>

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
