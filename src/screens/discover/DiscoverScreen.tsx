import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  Bookmark,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { FilterChip } from '@/components/ui/FilterChip';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { MasonryTile } from '@/components/domain/MasonryTile';
import { mockPins } from '@/mocks/pins';
import { useDiscoverStore } from '@/store/useDiscoverStore';
import { PinCategory, Pin } from '@/types';
import { copy } from '@/copy';

const CATEGORIES: PinCategory[] = [
  'All',
  'Mountains',
  'Beaches',
  'City',
  'Umrah',
  'Food',
  'Adventure',
];

export const DiscoverScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    savedPinIds,
    toggleSavePin,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    resetFilters,
  } = useDiscoverStore();

  const [isLoading, setIsLoading] = useState(true);

  // 600ms skeleton shimmer on first mount per Requirement 4
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const savedCount = Object.values(savedPinIds).filter(Boolean).length;

  // Filter pins based on category & search query
  const filteredPins = useMemo(() => {
    return mockPins.filter((pin) => {
      // Category filter
      if (selectedCategory !== 'All') {
        if (!pin.categories.includes(selectedCategory)) {
          return false;
        }
      }

      // Search query filter (name, country, subtitle, tags)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = pin.title.toLowerCase().includes(q);
        const matchesCountry = pin.country.toLowerCase().includes(q);
        const matchesSubtitle = pin.subtitle.toLowerCase().includes(q);
        const matchesTags = pin.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCountry && !matchesSubtitle && !matchesTags) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, searchQuery]);

  const activeCollection =
    selectedCategory !== 'All'
      ? copy.screens.discover.collections[
          selectedCategory as keyof typeof copy.screens.discover.collections
        ]
      : null;

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen">
      {/* Top App Bar */}
      <AppBar
        title={copy.screens.discover.title}
        subtitle={copy.screens.discover.subtitle}
        showBack={false}
        actions={
          <div className="flex items-center gap-1.5">
            <div
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-sb border border-ln text-[11px] font-bold text-tx select-none"
              title={`${savedCount} saved destinations`}
            >
              <Bookmark className="w-3 h-3 text-ia fill-ia" />
              <span className="font-mono tabular-nums">{savedCount}</span>
              <span className="text-[10px] text-t3 uppercase font-medium">
                {copy.screens.discover.savedCountLabel}
              </span>
            </div>
          </div>
        }
      />

      {/* Search Input Bar */}
      <div className="px-4 pt-2.5 pb-2 bg-bg">
        <div className="relative flex items-center w-full">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-t3">
            <Search className="w-4 h-4" />
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={copy.screens.discover.searchPlaceholder}
            className="w-full h-[46px] rounded-[14px] bg-sf border border-ln ps-10 pe-9 text-[14px] text-tx placeholder:text-t3 focus:border-ia focus:ring-2 focus:ring-ia/20 focus:outline-none transition-all shadow-xs"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={copy.screens.discover.clearSearchAria}
              className="absolute inset-y-0 end-0 flex items-center pe-3 text-t3 hover:text-tx transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Chips Scroll Row */}
      <div className="px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar flex-shrink-0">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <FilterChip
              key={category}
              selected={isSelected}
              onClick={() => setSelectedCategory(category)}
            >
              {copy.screens.discover.categories[category] || category}
            </FilterChip>
          );
        })}
      </div>

      {/* Collection View Header Banner when Category is Active */}
      {activeCollection && typeof activeCollection === 'object' && 'title' in activeCollection && (
        <div className="px-4 py-2">
          <div className="p-3.5 rounded-[16px] bg-gradient-to-br from-sf via-sb/60 to-sf border border-ia/30 shadow-xs flex flex-col gap-1.5 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-ia/15 text-ia text-[10px] font-extrabold uppercase tracking-wider border border-ia/25">
                  {activeCollection.badge}
                </span>
                <span className="text-[11px] text-t3 font-medium">
                  {filteredPins.length} destinations
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="text-[11px] font-bold text-ia hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{copy.screens.discover.collections.resetToAll}</span>
                <X className="w-3 h-3" />
              </button>
            </div>

            <h2 className="text-[16px] font-extrabold text-tx leading-tight">
              {activeCollection.title}
            </h2>
            <p className="text-[12.5px] text-t2 leading-relaxed">
              {activeCollection.subtitle}
            </p>
          </div>
        </div>
      )}

      {/* Main Masonry Grid or Empty State */}
      <div className="flex-1 px-4 py-3">
        {isLoading ? (
          <div className="columns-2 gap-3 space-y-3">
            {[220, 170, 260, 200, 230, 190].map((h, idx) => (
              <div
                key={`disc-skel-${idx}`}
                className="w-full rounded-[13px] bg-sf border border-ln p-2.5 flex flex-col justify-end gap-2 overflow-hidden break-inside-avoid"
                style={{ height: `${h}px` }}
              >
                <Skeleton
                  variant="rectangular"
                  className="w-full h-full rounded-[10px]"
                />
                <div className="flex flex-col gap-1 pt-1">
                  <Skeleton variant="text" width="80%" height={12} />
                  <Skeleton variant="text" width="50%" height={10} />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPins.length === 0 ? (
          <div className="py-12 flex items-center justify-center">
            <EmptyState
              icon={<Compass className="w-8 h-8 text-ia" />}
              heading={copy.screens.discover.emptySearchHeading}
              body={copy.screens.discover.emptySearchBody}
              cta={
                <Button
                  variant="secondary"
                  size="md"
                  onClick={resetFilters}
                  className="min-w-[160px] flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{copy.screens.discover.clearFiltersCta}</span>
                </Button>
              }
            />
          </div>
        ) : (
          <div className="columns-2 gap-3 space-y-3">
            {filteredPins.map((pin: Pin) => (
              <MasonryTile
                key={pin.id}
                title={pin.title}
                subtitle={pin.country}
                priceHint={pin.priceHint}
                aspect={pin.aspect}
                gradientBackground={pin.gradientBackground}
                saved={!!savedPinIds[pin.id]}
                onSaveToggle={() => toggleSavePin(pin.id)}
                onClick={() => navigate(`/discover/pin/${pin.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
