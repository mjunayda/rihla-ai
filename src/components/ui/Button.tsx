import React from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'neutral';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  type = 'button',
  ...props
}) => {
  const isDisabled = disabled || loading;

  // Size mapping according to SPEC §4 & §5
  // sm 38px (r11), md 48px (r14), lg 56px (r14)
  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'min-h-[38px] px-3 py-1.5 text-[13px] rounded-[11px] gap-1.5',
    md: 'min-h-[48px] px-4 py-2.5 text-[15px] rounded-[14px] gap-2',
    lg: 'min-h-[56px] px-6 py-3.5 text-[15px] rounded-[14px] gap-2.5',
  };

  // Variant styling
  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-grad text-white shadow-brand hover:opacity-95 active:scale-[0.99] border-none',
    secondary:
      'bg-transparent border-[1.5px] border-ia text-ia hover:bg-sb active:scale-[0.99]',
    ghost:
      'bg-transparent text-tx hover:bg-sb active:scale-[0.99] border-none',
    danger:
      'bg-er text-white hover:opacity-95 active:scale-[0.99] border-none',
    neutral:
      'bg-sb text-tx border border-ln hover:border-ls active:scale-[0.99]',
  };

  const disabledStyle =
    'bg-sb text-t3 border border-ln cursor-not-allowed shadow-none active:scale-100 hover:opacity-100';

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`relative inline-flex items-center justify-center font-bold tracking-tight transition-all duration-150 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
        fullWidth ? 'w-full' : ''
      } ${sizeStyles[size]} ${
        isDisabled ? disabledStyle : variantStyles[variant]
      } ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none flex-shrink-0" />
          {children && <span>{children}</span>}
        </>
      ) : (
        <>
          {leftIcon && <span className="inline-flex items-center flex-shrink-0">{leftIcon}</span>}
          {children && <span>{children}</span>}
          {rightIcon && <span className="inline-flex items-center flex-shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};
