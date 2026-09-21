import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { copy } from '@/copy';

export interface MasonryTileProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  aspect?: 'tall' | 'square' | 'portrait';
  saved?: boolean;
  onSaveToggle?: (isSaved: boolean) => void;
  onClick?: () => void;
  className?: string;
  id?: string;
}

export const MasonryTile: React.FC<MasonryTileProps> = ({
  title,
  subtitle,
  imageUrl,
  aspect = 'tall',
  saved = false,
  onSaveToggle,
  onClick,
  className = '',
  id,
}) => {
  const [isSaved, setIsSaved] = useState(saved);

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    onSaveToggle?.(nextSaved);
  };

  const aspectClasses: Record<string, string> = {
    tall: 'aspect-[3/4]',
    portrait: 'aspect-[4/5]',
    square: 'aspect-square',
  };

  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative w-full ${aspectClasses[aspect]} rounded-[13px] overflow-hidden bg-sb border border-ln cursor-pointer select-none group transition-transform active:scale-[0.99] ${className}`}
    >
      {/* Visual Image / Scenery */}
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-sb via-rs to-sf flex flex-col justify-end relative">
          <div className="absolute inset-0 opacity-30 mix-blend-overlay">
            <svg className="w-full h-full" viewBox="0 0 200 300" preserveAspectRatio="none">
              <polygon points="0,180 80,110 140,200 200,90 200,300 0,300" fill="var(--aiq)" />
            </svg>
          </div>
        </div>
      )}

      {/* Save Pill (SPEC §5: 8px/800, dark 60% bg top-right) */}
      <button
        type="button"
        onClick={handleSaveClick}
        className={`absolute top-2 end-2 z-10 px-2 py-0.5 rounded-full bg-black/60 text-white text-[8px] font-extrabold uppercase tracking-wider backdrop-blur-xs flex items-center gap-1 border border-white/20 transition-colors ${
          isSaved ? 'bg-ia text-white border-ia' : 'hover:bg-black/80'
        }`}
        aria-label={isSaved ? copy.domain.masonryTile.saved : copy.domain.masonryTile.save}
      >
        <Bookmark className={`w-2.5 h-2.5 ${isSaved ? 'fill-white text-white' : ''}`} />
        <span>{isSaved ? copy.domain.masonryTile.saved : copy.domain.masonryTile.save}</span>
      </button>

      {/* Caption Overlay at bottom */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 pt-6 flex flex-col justify-end text-white z-10 pointer-events-none">
        <span className="text-[12px] font-bold leading-tight drop-shadow-sm">{title}</span>
        {subtitle && (
          <span className="text-[10px] text-white/80 font-medium leading-tight mt-0.5 drop-shadow-sm">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
