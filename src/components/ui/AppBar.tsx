import React from 'react';
import { ChevronLeft } from 'lucide-react';

export interface AppBarAction {
  id: string;
  icon: React.ReactNode;
  label: string;
  hasNotification?: boolean;
  onClick?: () => void;
}

export interface AppBarProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  backAriaLabel?: string;
  leading?: React.ReactNode;
  actions?: React.ReactNode | AppBarAction[];
  className?: string;
}

export const AppBar: React.FC<AppBarProps> = ({
  title,
  subtitle,
  showBack = true,
  onBack,
  backAriaLabel = 'Go back',
  leading,
  actions,
  className = '',
}) => {
  return (
    <header
      className={`relative flex items-center justify-between w-full min-h-[52px] px-4 py-2 pt-[calc(env(safe-area-inset-top,0px)+8px)] bg-sf border-b border-ln ${className}`}
    >
      {/* Leading slot: custom leading component, or back button, or spacer */}
      <div className="flex items-center min-w-[40px] flex-shrink-0">
        {leading ? (
          leading
        ) : showBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label={backAriaLabel}
            className="flex items-center justify-center min-w-[34px] min-h-[34px] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-sb flex items-center justify-center text-tx transition-colors hover:bg-ln active:scale-95">
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </span>
          </button>
        ) : (
          <div className="w-8 h-8" />
        )}
      </div>

      {/* Title block */}
      {title ? (
        <div className="flex-1 text-center px-2 truncate">
          <h1 className="text-[16px] font-extrabold text-tx tracking-tight truncate leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11.5px] font-medium text-t2 truncate leading-tight mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      ) : (
        <div className="flex-1" />
      )}

      {/* Actions */}
      <div className="flex items-center justify-end min-w-[40px] gap-2 flex-shrink-0">
        {Array.isArray(actions)
          ? actions.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={action.onClick}
                aria-label={action.label}
                className="relative flex items-center justify-center min-w-[34px] min-h-[34px] rounded-full text-tx hover:bg-sb active:scale-95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-sb flex items-center justify-center text-tx">
                  {action.icon}
                </span>
                {action.hasNotification && (
                  <span
                    className="absolute top-0.5 end-0.5 w-2 h-2 rounded-full bg-er ring-2 ring-sf"
                    aria-hidden="true"
                  />
                )}
              </button>
            ))
          : actions || <div className="w-8 h-8" />}
      </div>
    </header>
  );
};
