import React, { useState, useEffect } from 'react';
import { Bookmark, Tag } from 'lucide-react';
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
  priceHint?: string;
  gradientBackground?: string;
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
  priceHint,
  gradientBackground,
}) => {
  const [isSaved, setIsSaved] = useState(saved);

  useEffect(() => {
    setIsSaved(saved);
  }, [saved]);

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
      className={`relative w-full ${aspectClasses[aspect]} rounded-[13px] overflow-hidden bg-sb border border-ln cursor-pointer select-none group transition-transform active:scale-[0.99] break-inside-avoid inline-block mb-3 ${className}`}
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
        <div
          className="w-full h-full flex flex-col justify-end relative transition-transform duration-500 group-hover:scale-105"
          style={{
            background: gradientBackground || 'var(--grad-2)',
          }}
        >
          {/* Subtle geometric landscape illustration overlay */}
          <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 200 300" preserveAspectRatio="none">
              <polygon points="0,180 80,110 140,200 200,90 200,300 0,300" fill="var(--aiq)" />
              <polygon points="40,240 110,170 170,220 200,160 200,300 0,300" fill="var(--ia)" opacity="0.6" />
            </svg>
          </div>
          {/* Subtle star / sparkle ambient lights */}
          <div className="absolute top-4 start-4 w-1.5 h-1.5 rounded-full bg-white/40 blur-[0.5px]" />
          <div className="absolute top-8 start-10 w-1 h-1 rounded-full bg-white/30 blur-[0.5px]" />
          <div className="absolute top-6 end-12 w-1 h-1 rounded-full bg-white/50 blur-[0.5px]" />
        </div>
      )}

      {/* Save Pill (SPEC §5: 8px/800, dark 60% bg top-right) */}
      <button
        type="button"
        onClick={handleSaveClick}
        className={`absolute top-2 end-2 z-10 px-2.5 py-1 rounded-full text-white text-[8px] font-extrabold uppercase tracking-wider backdrop-blur-sm flex items-center gap-1 border transition-all cursor-pointer ${
          isSaved
            ? 'bg-ia border-ia text-white shadow-sm'
            : 'bg-black/60 hover:bg-black/80 border-white/20'
        }`}
        aria-label={isSaved ? copy.domain.masonryTile.saved : copy.domain.masonryTile.save}
      >
        <Bookmark className={`w-2.5 h-2.5 ${isSaved ? 'fill-white text-white' : ''}`} />
        <span>{isSaved ? copy.domain.masonryTile.saved : copy.domain.masonryTile.save}</span>
      </button>

      {/* Caption Overlay at bottom */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-2.5 pt-7 flex flex-col justify-end text-white z-10 pointer-events-none">
        <span className="text-[12.5px] font-bold leading-tight drop-shadow-sm truncate">
          {title}
        </span>
        {subtitle && (
          <span className="text-[10px] text-white/80 font-medium leading-tight mt-0.5 drop-shadow-sm truncate">
            {subtitle}
          </span>
        )}
        {priceHint && (
          <div className="inline-flex items-center gap-1 mt-1 text-[10px] font-mono font-bold text-white/95 drop-shadow-sm">
            <Tag className="w-2.5 h-2.5 text-aiq flex-shrink-0" />
            <span className="tabular-nums truncate">{priceHint}</span>
          </div>
        )}
      </div>
    </div>
  );
};
