import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  showCloseButton?: boolean;
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  actions,
  showCloseButton = true,
  className = '',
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dim-backdrop backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-[350px] bg-sf rounded-[20px] border border-ln p-5 flex flex-col gap-4 animate-modal-pop ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between gap-2">
            <div>
              {title && (
                <h3 className="text-[19px] font-extrabold text-tx tracking-tight leading-tight">
                  {title}
                </h3>
              )}
              {description && (
                <p className="text-[13px] text-t2 mt-1 leading-normal">
                  {description}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex items-center justify-center min-w-[34px] min-h-[34px] rounded-full text-t3 hover:text-tx hover:bg-sb active:scale-95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia cursor-pointer flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        {children && <div className="text-[14px] text-t2">{children}</div>}

        {/* Action buttons */}
        {actions && (
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-ln">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};
