import React from 'react';

export interface ProgressBarProps {
  value: number; // 0 - 100
  max?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showValue = false,
  className = '',
}) => {
  const percentage = Math.min(Math.max(0, (value / max) * 100), 100);

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-[11.5px] font-semibold text-t2">
          {label && <span>{label}</span>}
          {showValue && (
            <span className="font-mono tabular-nums text-tx">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}

      {/* 4px track with --ln and --grad fill */}
      <div
        role="progressbar"
        aria-valuenow={Math.round(percentage)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
        className="w-full h-1 bg-ln rounded-full overflow-hidden"
      >
        <div
          className="h-full bg-grad rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
