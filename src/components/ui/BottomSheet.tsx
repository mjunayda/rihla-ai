import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
  showCloseButton?: boolean;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  title,
  children,
  className = '',
  showCloseButton = true,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col justify-end bg-dim-backdrop backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-h-[86vh] bg-sf rounded-t-[24px] border-t border-ln flex flex-col overflow-hidden animate-sheet-up ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 34×4 Grab Handle */}
        <div className="w-full flex items-center justify-center pt-3 pb-1 flex-shrink-0 cursor-grab">
          <div className="w-[34px] h-[4px] rounded-full bg-ls" />
        </div>

        {/* Optional Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between px-4 py-2 flex-shrink-0 border-b border-ln">
            <h2 className="text-[17px] font-extrabold text-tx tracking-tight truncate">
              {title || ''}
            </h2>
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sheet"
                className="flex items-center justify-center min-w-[34px] min-h-[34px] rounded-full text-t3 hover:text-tx hover:bg-sb active:scale-95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-4 py-4 pb-[calc(env(safe-area-inset-bottom,16px)+16px)] flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};
