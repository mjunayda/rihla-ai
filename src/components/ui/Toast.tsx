import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X, Sparkles } from 'lucide-react';

export type ToastVariant = 'neutral' | 'success' | 'warning' | 'error' | 'ai';

export interface ToastProps {
  isOpen: boolean;
  message: string;
  description?: string;
  variant?: ToastVariant;
  icon?: React.ReactNode;
  durationMs?: number;
  onClose?: () => void;
  action?: React.ReactNode;
  className?: string;
}

export const Toast: React.FC<ToastProps> = ({
  isOpen,
  message,
  description,
  variant = 'neutral',
  icon,
  durationMs = 3000,
  onClose,
  action,
  className = '',
}) => {
  useEffect(() => {
    if (!isOpen || durationMs <= 0 || !onClose) return;

    const timer = setTimeout(() => {
      onClose();
    }, durationMs);

    return () => clearTimeout(timer);
  }, [isOpen, durationMs, onClose]);

  if (!isOpen) return null;

  const defaultIcons: Record<ToastVariant, React.ReactNode> = {
    neutral: <Info className="w-5 h-5 text-t2" />,
    success: <CheckCircle2 className="w-5 h-5 text-ok" />,
    warning: <AlertCircle className="w-5 h-5 text-wn" />,
    error: <AlertCircle className="w-5 h-5 text-er" />,
    ai: <Sparkles className="w-5 h-5 text-aiq" />,
  };

  return (
    <aside
      aria-live="polite"
      className={`fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none ${className}`}
    >
      <div
        className="pointer-events-auto flex items-center justify-between w-full max-w-[358px] bg-rs border border-ln rounded-[14px] p-3 gap-3 animate-toast-drop"
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="flex-shrink-0 flex items-center justify-center">
            {icon || defaultIcons[variant]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13.5px] font-bold text-tx leading-tight truncate">
              {message}
            </p>
            {description && (
              <p className="text-[11.5px] text-t2 mt-0.5 leading-tight truncate">
                {description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          {action}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="flex items-center justify-center min-w-[34px] min-h-[34px] rounded-full text-t3 hover:text-tx hover:bg-sb active:scale-95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
