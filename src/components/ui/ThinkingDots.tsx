import React from 'react';

export interface ThinkingDotsProps {
  size?: 'sm' | 'md';
  className?: string;
}

export const ThinkingDots: React.FC<ThinkingDotsProps> = ({
  size = 'md',
  className = '',
}) => {
  const dotSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  return (
    <div
      role="status"
      aria-label="AI agent is thinking"
      className={`inline-flex items-center gap-1.5 px-3 py-2 bg-sb border border-ln rounded-full select-none ${className}`}
    >
      <span
        className={`${dotSize} rounded-full bg-dot-violet animate-dot-1`}
        aria-hidden="true"
      />
      <span
        className={`${dotSize} rounded-full bg-dot-indigo animate-dot-2`}
        aria-hidden="true"
      />
      <span
        className={`${dotSize} rounded-full bg-dot-cyan animate-dot-3`}
        aria-hidden="true"
      />
    </div>
  );
};
