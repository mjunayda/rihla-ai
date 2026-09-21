import React, { forwardRef } from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  leftAdornment?: React.ReactNode;
  rightAdornment?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      leftAdornment,
      rightAdornment,
      disabled,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
    const hasError = !!errorMessage;

    return (
      <div className="flex flex-col w-full text-start">
        {label && (
          <label
            htmlFor={inputId}
            className="text-[12.5px] font-semibold text-t2 mb-1.5 select-none"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center w-full">
          {leftAdornment && (
            <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-t3">
              {leftAdornment}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            className={`w-full h-[52px] rounded-[14px] border-[1.5px] text-[15px] font-medium transition-all duration-150 outline-none ${
              leftAdornment ? 'ps-10' : 'ps-3.5'
            } ${rightAdornment ? 'pe-10' : 'pe-3.5'} ${
              disabled
                ? 'bg-sb text-t3 border-ln cursor-not-allowed placeholder:text-t3/60'
                : hasError
                ? 'bg-sf text-tx border-er focus:ring-2 focus:ring-er/25'
                : 'bg-sf text-tx border-ln focus:border-ia focus:ring-2 focus:ring-ia/25 hover:border-ls placeholder:text-t3'
            } ${className}`}
            {...props}
          />

          {rightAdornment && (
            <div className="absolute inset-y-0 end-0 flex items-center pe-3.5 text-t3">
              {rightAdornment}
            </div>
          )}
        </div>

        {hasError ? (
          <span className="text-[11.5px] text-er font-medium mt-1.5 select-none">
            {errorMessage}
          </span>
        ) : helperText ? (
          <span className="text-[11.5px] text-t3 mt-1.5 select-none">{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
