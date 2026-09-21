import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface ListRowProps {
  icon?: React.ReactNode;
  title: React.ReactNode;
  caption?: React.ReactNode;
  actionSlot?: React.ReactNode;
  showChevron?: boolean;
  hasDivider?: boolean;
  onClick?: () => void;
  className?: string;
}

export const ListRow: React.FC<ListRowProps> = ({
  icon,
  title,
  caption,
  actionSlot,
  showChevron = true,
  hasDivider = true,
  onClick,
  className = '',
}) => {
  const isInteractive = !!onClick;

  const content = (
    <div
      className={`min-h-[48px] py-3 flex items-center justify-between gap-3 ${
        hasDivider ? 'border-b border-ln' : ''
      } ${className}`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {icon && (
          <div className="w-[34px] h-[34px] rounded-[11px] bg-sb flex items-center justify-center text-tx flex-shrink-0 border border-ln">
            {icon}
          </div>
        )}
        <div className="flex flex-col min-w-0 flex-1 text-start">
          <span className="text-[15px] font-bold text-tx truncate leading-snug">{title}</span>
          {caption && (
            <span className="text-[13px] text-t2 font-normal truncate leading-snug">
              {caption}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0 ms-2">
        {actionSlot}
        {showChevron && <ChevronRight className="w-4 h-4 text-t3 flex-shrink-0" />}
      </div>
    </div>
  );

  if (isInteractive) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="w-full text-start p-0 bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia rounded-[8px]"
      >
        {content}
      </button>
    );
  }

  return content;
};
