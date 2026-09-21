import React from 'react';
import { Compass } from 'lucide-react';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  heading: string;
  body: string;
  cta?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  heading,
  body,
  cta,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center px-4 py-8 max-w-sm mx-auto ${className}`}
    >
      {/* 74px icon tile r26 */}
      <div className="w-[74px] h-[74px] rounded-[26px] bg-sb border border-ln flex items-center justify-center text-ia mb-4 flex-shrink-0">
        {icon || <Compass className="w-8 h-8 text-ia" />}
      </div>

      <h3 className="text-[18px] font-extrabold text-tx tracking-tight leading-snug mb-1.5">
        {heading}
      </h3>

      <p className="text-[14px] text-t2 leading-relaxed max-w-[280px] mb-6">
        {body}
      </p>

      {cta && <div className="w-full flex justify-center">{cta}</div>}
    </div>
  );
};
