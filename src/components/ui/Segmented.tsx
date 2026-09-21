import React from 'react';

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface SegmentedProps<T extends string = string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
}

export function Segmented<T extends string = string>({
  options,
  value,
  onChange,
  disabled = false,
  className = '',
}: SegmentedProps<T>) {
  return (
    <div
      role="radiogroup"
      className={`bg-sb rounded-[12px] p-1 border border-ln flex items-center gap-1 select-none ${
        disabled ? 'opacity-50 pointer-events-none' : ''
      } ${className}`}
    >
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={`flex-1 min-h-[34px] px-3 py-1.5 rounded-[9px] text-[13px] inline-flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia ${
              isActive
                ? 'bg-sf text-tx font-bold border border-ln shadow-sm'
                : 'bg-transparent text-t2 font-medium hover:text-tx border border-transparent'
            }`}
          >
            {option.icon && (
              <span className="inline-flex items-center flex-shrink-0">{option.icon}</span>
            )}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
