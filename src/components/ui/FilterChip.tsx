import React from 'react';

export interface FilterChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const FilterChip: React.FC<FilterChipProps> = ({
  selected = false,
  icon,
  children,
  className = '',
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`min-h-[34px] px-3 py-[7px] rounded-full text-[11.5px] inline-flex items-center gap-1.5 transition-all duration-150 cursor-pointer select-none border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
        selected
          ? 'bg-ia/15 border-ia text-ia font-bold shadow-sm'
          : 'bg-sb border-ln text-t2 hover:text-tx hover:border-ls font-semibold'
      } ${className}`}
      {...props}
    >
      {icon && <span className="inline-flex items-center flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};
