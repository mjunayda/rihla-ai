import React from 'react';

export type PillVariant =
  | 'neutral'
  | 'brand'
  | 'ai'
  | 'success'
  | 'warning'
  | 'error'
  | 'social';

export interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: PillVariant;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Pill: React.FC<PillProps> = ({
  variant = 'neutral',
  icon,
  children,
  className = '',
  ...props
}) => {
  // SPEC §5: 10.5px/700, r99, tinted bg ~16% + matching text
  const variantStyles: Record<PillVariant, string> = {
    neutral: 'bg-sb text-t2 border border-ln',
    brand: 'bg-ia/15 text-ia border border-ia/20',
    ai: 'bg-aiq/15 text-aiq border border-aiq/20',
    success: 'bg-ok-bg text-ok border border-ok/20',
    warning: 'bg-wn-bg text-wn border border-wn/20',
    error: 'bg-er-bg text-er border border-er/20',
    social: 'bg-soc/15 text-soc border border-soc/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-bold tracking-wider uppercase select-none ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="inline-flex items-center flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
