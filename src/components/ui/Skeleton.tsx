import React from 'react';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular' | 'card';

export interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'rectangular',
  width,
  height,
  className = '',
}) => {
  const variantStyles: Record<SkeletonVariant, string> = {
    text: 'h-4 w-full rounded-[6px]',
    circular: 'w-10 h-10 rounded-full flex-shrink-0',
    rectangular: 'w-full h-12 rounded-[14px]',
    card: 'w-full h-32 rounded-[18px]',
  };

  const style: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  return (
    <div
      style={style}
      aria-hidden="true"
      className={`animate-shimmer overflow-hidden ${variantStyles[variant]} ${className}`}
    />
  );
};
