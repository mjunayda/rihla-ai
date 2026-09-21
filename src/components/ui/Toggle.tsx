import React from 'react';

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  id?: string;
  className?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  disabled = false,
  label,
  id,
  className = '',
}) => {
  const toggleId = id || (label ? `toggle-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div className={`inline-flex items-center justify-between gap-3 ${className}`}>
      {label && (
        <label
          htmlFor={toggleId}
          className={`text-[14px] font-medium text-tx select-none cursor-pointer ${
            disabled ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {label}
        </label>
      )}

      <button
        id={toggleId}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label || 'Toggle switch'}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex items-center w-[42px] h-[25px] rounded-full p-[2.5px] transition-all duration-200 select-none flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        } ${
          checked ? 'bg-grad-2 border border-transparent' : 'bg-sb border border-ln hover:border-ls'
        }`}
      >
        <span
          className={`w-[20px] h-[20px] rounded-full bg-white transition-transform duration-200 flex-shrink-0 ${
            checked ? 'translate-x-[17px] rtl:-translate-x-[17px]' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
};
