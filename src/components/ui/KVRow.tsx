import React from 'react';
import { Pill } from './Pill';
import { AlertTriangle } from 'lucide-react';

export interface KVRowProps {
  label: string;
  value: React.ReactNode;
  flagged?: boolean;
  flagLabel?: string;
  onFlagClick?: () => void;
  className?: string;
}

export const KVRow: React.FC<KVRowProps> = ({
  label,
  value,
  flagged = false,
  flagLabel = 'Check',
  onFlagClick,
  className = '',
}) => {
  return (
    <div
      className={`flex items-center justify-between rounded-[9px] px-3.5 py-2.5 transition-colors gap-3 ${
        flagged
          ? 'bg-wn-bg border border-wn'
          : 'bg-sb border border-transparent'
      } ${className}`}
    >
      {/* Key: 11px/600 uppercase, --t3 */}
      <span className="text-[11px] font-semibold text-t3 uppercase tracking-wider select-none truncate flex-shrink-0">
        {label}
      </span>

      {/* Value & optional flagged Check pill */}
      <div className="flex items-center gap-2 min-w-0 justify-end flex-1">
        <span className="font-mono text-[13px] font-medium tracking-[0.02em] text-tx tabular-nums truncate">
          {value}
        </span>

        {flagged && (
          <div className="flex items-center flex-shrink-0">
            {onFlagClick ? (
              <button
                type="button"
                onClick={onFlagClick}
                className="cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-wn rounded-full active:scale-95"
              >
                <Pill variant="warning" icon={<AlertTriangle className="w-3 h-3" />}>
                  {flagLabel}
                </Pill>
              </button>
            ) : (
              <Pill variant="warning" icon={<AlertTriangle className="w-3 h-3" />}>
                {flagLabel}
              </Pill>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
