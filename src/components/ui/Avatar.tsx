import React from 'react';

export type AvatarSize = 24 | 32 | 40 | 56 | 78 | 'sm' | 'md' | 'lg';
export type StoryRing = 'none' | 'unseen' | 'seen';
export type AvatarGradient =
  | 'grad-2'
  | 'fuchsia-violet'
  | 'azure-cyan'
  | 'indigo-fuchsia'
  | 'cyan-azure'
  | 'gradient-fuchsia-violet'
  | 'gradient-azure-cyan'
  | 'gradient-indigo-fuchsia'
  | 'gradient-cyan-azure';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize;
  initials?: string;
  src?: string;
  alt?: string;
  storyRing?: StoryRing;
  story?: StoryRing;
  gradient?: AvatarGradient;
  gradientVariant?: AvatarGradient;
}

export const Avatar: React.FC<AvatarProps> = ({
  size = 40,
  initials = 'RA',
  src,
  alt = 'Avatar',
  storyRing,
  story = 'none',
  gradient,
  gradientVariant,
  className = '',
  ...props
}) => {
  const activeRing = storyRing ?? story;
  const activeGradient = gradientVariant ?? gradient ?? 'grad-2';

  const numericSize: 24 | 32 | 40 | 56 | 78 =
    typeof size === 'number'
      ? size
      : size === 'sm'
      ? 32
      : size === 'lg'
      ? 56
      : 40;

  const sizeMap: Record<24 | 32 | 40 | 56 | 78, { box: string; text: string; ringOffset: string }> = {
    24: { box: 'w-6 h-6', text: 'text-[9.5px]', ringOffset: 'p-[1.5px]' },
    32: { box: 'w-8 h-8', text: 'text-xs', ringOffset: 'p-[2px]' },
    40: { box: 'w-10 h-10', text: 'text-sm', ringOffset: 'p-[2px]' },
    56: { box: 'w-14 h-14', text: 'text-lg', ringOffset: 'p-[3px]' },
    78: { box: 'w-[78px] h-[78px]', text: 'text-2xl', ringOffset: 'p-[3.5px]' },
  };

  const gradientMap: Record<AvatarGradient, string> = {
    'grad-2': 'bg-grad-2',
    'fuchsia-violet': 'bg-grad-fuchsia-violet',
    'azure-cyan': 'bg-grad-azure-cyan',
    'indigo-fuchsia': 'bg-grad-indigo-fuchsia',
    'cyan-azure': 'bg-grad-cyan-azure',
    'gradient-fuchsia-violet': 'bg-grad-fuchsia-violet',
    'gradient-azure-cyan': 'bg-grad-azure-cyan',
    'gradient-indigo-fuchsia': 'bg-grad-indigo-fuchsia',
    'gradient-cyan-azure': 'bg-grad-cyan-azure',
  };

  const currentSize = sizeMap[numericSize];

  // Story ring per SPEC §5: unseen = 4px fuchsia (--soc), seen = 3.5px --ls
  const renderAvatarContent = () => (
    <div
      className={`${currentSize.box} rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 select-none ${
        gradientMap[activeGradient]
      }`}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={(e) => {
            // If image fails, fallback to rendering initials
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <span className={`font-extrabold text-white tracking-tight ${currentSize.text}`}>
          {initials.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );

  if (activeRing === 'unseen') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full border-4 border-soc ${currentSize.ringOffset} ${className}`}
        {...props}
      >
        {renderAvatarContent()}
      </div>
    );
  }

  if (activeRing === 'seen') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full border-[3.5px] border-ls ${currentSize.ringOffset} ${className}`}
        {...props}
      >
        {renderAvatarContent()}
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-shrink-0 ${className}`} {...props}>
      {renderAvatarContent()}
    </div>
  );
};
