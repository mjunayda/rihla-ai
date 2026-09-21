import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
  interactive?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  selected = false,
  interactive = false,
  children,
  className = '',
  onClick,
  ...props
}) => {
  const isClickable = interactive || !!onClick;

  return (
    <div
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
              }
            }
          : undefined
      }
      className={`bg-sf rounded-[18px] transition-all duration-150 p-4 border ${
        selected
          ? 'border-ia ring-2 ring-ia'
          : 'border-ln hover:border-ls'
      } ${
        isClickable
          ? 'cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
