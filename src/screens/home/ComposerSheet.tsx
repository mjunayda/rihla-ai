import React, { useState } from 'react';
import { Check, MapPin, Sparkles, Image as ImageIcon } from 'lucide-react';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { useFeedStore } from '@/store/useFeedStore';
import { useSessionStore } from '@/store/useSessionStore';
import { Post, Author } from '@/types';
import { copy } from '@/copy';

export interface ComposerSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated?: (newPost: Post) => void;
}

interface ScenicPreset {
  id: string;
  name: string;
  location: string;
  country: string;
  gradientClass: string;
  svgPath: string;
}

const scenicPresets: ScenicPreset[] = [
  {
    id: 'preset-hunza',
    name: copy.screens.home.composer.presets.hunza,
    location: 'Hunza',
    country: 'Pakistan',
    gradientClass: 'from-amber-600/60 via-purple-700/60 to-indigo-900/80',
    svgPath: 'M0 320 L120 220 L240 340 L340 180 L400 260 L400 500 L0 500 Z',
  },
  {
    id: 'preset-skardu',
    name: copy.screens.home.composer.presets.skardu,
    location: 'Skardu',
    country: 'Pakistan',
    gradientClass: 'from-sky-500/50 via-indigo-600/50 to-amber-700/60',
    svgPath: 'M0 340 L160 250 L260 360 L380 230 L400 300 L400 500 L0 500 Z',
  },
  {
    id: 'preset-dubai',
    name: copy.screens.home.composer.presets.dubai,
    location: 'Dubai',
    country: 'United Arab Emirates',
    gradientClass: 'from-pink-600/60 via-purple-800/60 to-blue-900/80',
    svgPath: 'M0 300 L100 210 L220 330 L320 240 L400 290 L400 500 L0 500 Z',
  },
  {
    id: 'preset-istanbul',
    name: copy.screens.home.composer.presets.istanbul,
    location: 'Istanbul',
    country: 'Turkey',
    gradientClass: 'from-teal-600/60 via-blue-800/60 to-indigo-950/80',
    svgPath: 'M0 310 L140 230 L270 340 L360 210 L400 280 L400 500 L0 500 Z',
  },
  {
    id: 'preset-fairymeadows',
    name: copy.screens.home.composer.presets.fairyMeadows,
    location: 'Fairy Meadows',
    country: 'Pakistan',
    gradientClass: 'from-emerald-600/60 via-teal-800/60 to-slate-950/80',
    svgPath: 'M0 330 L110 200 L230 320 L350 170 L400 250 L400 500 L0 500 Z',
  },
  {
    id: 'preset-passu',
    name: copy.screens.home.composer.presets.passu,
    location: 'Passu',
    country: 'Pakistan',
    gradientClass: 'from-violet-600/60 via-fuchsia-800/60 to-purple-950/80',
    svgPath: 'M0 300 L130 190 L250 310 L370 190 L400 270 L400 500 L0 500 Z',
  },
];

const availableLocations = [
  { name: 'Hunza', country: 'Pakistan' },
  { name: 'Skardu', country: 'Pakistan' },
  { name: 'Dubai', country: 'United Arab Emirates' },
  { name: 'Istanbul', country: 'Turkey' },
  { name: 'Swat Valley', country: 'Pakistan' },
  { name: 'Lahore', country: 'Pakistan' },
];

export const ComposerSheet: React.FC<ComposerSheetProps> = ({
  isOpen,
  onClose,
  onPostCreated,
}) => {
  const { addPost } = useFeedStore();
  const { name, handle } = useSessionStore();

  const [selectedPresetId, setSelectedPresetId] = useState<string>('preset-hunza');
  const [caption, setCaption] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<{ name: string; country: string }>({
    name: 'Hunza',
    country: 'Pakistan',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Derive initials
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'MJ';

  const currentUserAuthor: Author = {
    id: 'user-current',
    name: name || 'Muhammad Junaid',
    handle: handle || '@junaid.travels',
    initials,
    gradientVariant: 'grad-2',
  };

  const handleSelectPreset = (preset: ScenicPreset) => {
    setSelectedPresetId(preset.id);
    const locMatch = availableLocations.find((l) => l.name.includes(preset.location));
    if (locMatch) {
      setSelectedLocation(locMatch);
    }
  };

  const handlePost = () => {
    if (!caption.trim()) return;

    setIsSubmitting(true);

    const isHunza = selectedLocation.name.toLowerCase().includes('hunza');
    const isSkardu = selectedLocation.name.toLowerCase().includes('skardu');

    const newPost: Post = {
      id: `POST-${Date.now()}`,
      author: currentUserAuthor,
      location: selectedLocation.name,
      country: selectedLocation.country,
      caption: caption.trim(),
      likeCount: 0,
      commentCount: 0,
      timestamp: 'Just now',
      bookableStrip: isHunza
        ? {
            destination: 'Hunza Valley',
            route: 'ISB → GIL / KHI → GIL',
            startingPricePKR: 18500,
            ctaText: copy.screens.home.bookableStrip.ctaText,
          }
        : isSkardu
        ? {
            destination: 'Skardu Cold Desert',
            route: 'LHE → KDU / ISB → KDU',
            startingPricePKR: 24000,
            ctaText: copy.screens.home.bookableStrip.ctaText,
          }
        : undefined,
    };

    addPost(newPost);
    onPostCreated?.(newPost);

    setTimeout(() => {
      setIsSubmitting(false);
      setCaption('');
      onClose();
    }, 120);
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={copy.screens.home.composer.title}
    >
      <div className="flex flex-col gap-4 pb-2">
        {/* User identification row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Avatar
              initials={initials}
              size="md"
              gradientVariant="grad-2"
              aria-label={name}
            />
            <div className="flex flex-col">
              <span className="text-[14px] font-bold text-tx leading-tight">
                {currentUserAuthor.name}
              </span>
              <span className="text-[11.5px] text-t3 font-medium">
                {currentUserAuthor.handle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-sb border border-ln rounded-full text-[11.5px] font-bold text-tx">
            <MapPin className="w-3.5 h-3.5 text-aiq" />
            <span>{selectedLocation.name}</span>
          </div>
        </div>

        {/* Scenic visual preset selector (Image placeholder grid) */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-[12.5px] font-bold text-tx flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-ia" />
              {copy.screens.home.composer.photoGridLabel}
            </label>
            <span className="text-[11px] text-t3">6 Presets</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {scenicPresets.map((preset) => {
              const isSelected = preset.id === selectedPresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className={`group relative aspect-[4/3] rounded-[12px] overflow-hidden border transition-all text-start cursor-pointer focus:outline-none ${
                    isSelected
                      ? 'border-ia ring-2 ring-ia/40 shadow-xs'
                      : 'border-ln hover:border-ls'
                  }`}
                  aria-label={preset.name}
                >
                  {/* Preset gradient backdrop */}
                  <div
                    className={`w-full h-full bg-gradient-to-br ${preset.gradientClass} relative flex flex-col justify-end p-1.5`}
                  >
                    <svg
                      className="absolute inset-0 w-full h-full opacity-35 mix-blend-screen pointer-events-none"
                      viewBox="0 0 400 500"
                      preserveAspectRatio="none"
                    >
                      <path d={preset.svgPath} fill="var(--sf)" opacity="0.6" />
                    </svg>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <span className="relative z-10 text-[10px] font-bold text-white leading-tight truncate">
                      {preset.name}
                    </span>

                    {isSelected && (
                      <div className="absolute top-1 end-1 z-10 w-4 h-4 rounded-full bg-ia text-white flex items-center justify-center shadow-xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Caption Textarea */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[12.5px] font-bold text-tx">
            Story Caption
          </label>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={3}
            placeholder={copy.screens.home.composer.captionPlaceholder}
            className="w-full p-3 bg-sb border border-ln rounded-[14px] text-[13.5px] text-tx placeholder:text-t3 focus:outline-none focus:border-ia focus:ring-1 focus:ring-ia resize-none leading-relaxed"
          />
        </div>

        {/* Location Tag Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[12.5px] font-bold text-tx flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-aiq" />
            {copy.screens.home.composer.locationTagLabel}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {availableLocations.map((loc) => {
              const isActive = selectedLocation.name === loc.name;
              return (
                <button
                  key={loc.name}
                  type="button"
                  onClick={() => setSelectedLocation(loc)}
                  className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-ia/15 border border-ia text-ia font-bold'
                      : 'bg-sb border border-ln text-t2 hover:text-tx hover:border-ls'
                  }`}
                >
                  {loc.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Post Button */}
        <Button
          variant="primary"
          size="lg"
          onClick={handlePost}
          disabled={!caption.trim() || isSubmitting}
          className="w-full mt-2"
        >
          <Sparkles className="w-4 h-4 me-2" />
          <span>
            {isSubmitting
              ? copy.screens.home.composer.postingButton
              : copy.screens.home.composer.postButton}
          </span>
        </Button>
      </div>
    </BottomSheet>
  );
};
