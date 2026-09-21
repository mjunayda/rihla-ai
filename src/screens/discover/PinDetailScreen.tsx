import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Clock,
  PlaneTakeoff,
  Bookmark,
  Share2,
  CheckCircle2,
  Tag,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { Toast } from '@/components/ui/Toast';
import { MasonryTile } from '@/components/domain/MasonryTile';
import { mockPins } from '@/mocks/pins';
import { useDiscoverStore } from '@/store/useDiscoverStore';
import { copy } from '@/copy';

export interface PinDetailScreenProps {
  pinId?: string;
  onBack?: () => void;
}

export const PinDetailScreen: React.FC<PinDetailScreenProps> = ({
  pinId: propPinId,
  onBack,
}) => {
  const navigate = useNavigate();
  const params = useParams<{ pinId: string }>();
  const activePinId = propPinId || params.pinId || 'PIN-HUNZA';

  const { savedPinIds, toggleSavePin } = useDiscoverStore();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const targetPin = mockPins.find((p) => p.id === activePinId) || mockPins[0];

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate('/discover');
    }
  };

  if (!targetPin) {
    return (
      <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen">
        <AppBar title={copy.screens.discover.title} onBack={handleBack} />
        <div className="flex-1 flex items-center justify-center p-4">
          <span className="text-t2 text-[14px]">Destination not found.</span>
        </div>
      </div>
    );
  }

  const pin = targetPin;
  const isSaved = !!savedPinIds[pin.id];

  const relatedPins = mockPins
    .filter(
      (p) =>
        pin.relatedPinIds.includes(p.id) ||
        (p.id !== pin.id && p.categories.some((c) => pin.categories.includes(c)))
    )
    .slice(0, 4);

  const handleSaveToggle = () => {
    toggleSavePin(pin.id);
    const nextSaved = !isSaved;
    setToastMessage(
      nextSaved
        ? `${pin.title} saved to your wishlist`
        : `${pin.title} removed from your wishlist`
    );
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    setToastMessage(copy.screens.discover.pinDetail.shareToast);
  };

  const handleBookFlights = () => {
    navigate('/rihla', {
      state: {
        prefilledMessage: pin.flightDeepLinkQuery,
      },
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen relative">
      {/* Toast Notification */}
      <Toast
        isOpen={!!toastMessage}
        message={toastMessage || ''}
        variant="neutral"
        onClose={() => setToastMessage(null)}
      />

      {/* Top Header */}
      <AppBar
        title={pin.title}
        subtitle={pin.country}
        showBack={true}
        onBack={handleBack}
        actions={
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleSaveToggle}
              aria-label={copy.screens.discover.pinDetail.saveAria}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isSaved
                  ? 'text-ia bg-sb border border-ia/40 shadow-xs'
                  : 'text-t2 hover:text-tx hover:bg-sb border border-transparent'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-ia text-ia' : ''}`} />
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label={copy.screens.discover.pinDetail.shareAria}
              className="w-9 h-9 rounded-full flex items-center justify-center text-t2 hover:text-tx hover:bg-sb border border-transparent transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        }
      />

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto min-h-0 pb-24">
        {/* Scenic Hero Banner */}
        <div className="relative w-full aspect-[4/3] max-h-[320px] bg-sb overflow-hidden flex flex-col justify-end">
          {pin.imageUrl ? (
            <img
              src={pin.imageUrl}
              alt={pin.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className="w-full h-full flex flex-col justify-end relative"
              style={{ background: pin.gradientBackground }}
            >
              {/* Overlay landscape illustration */}
              <div className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                  <polygon points="0,200 120,110 240,220 340,90 400,160 400,300 0,300" fill="var(--aiq)" />
                  <polygon points="40,240 180,140 280,250 400,180 400,300 0,300" fill="var(--ia)" opacity="0.6" />
                </svg>
              </div>
              <div className="absolute top-6 start-6 w-2 h-2 rounded-full bg-white/40 blur-[0.5px]" />
              <div className="absolute top-12 start-20 w-1.5 h-1.5 rounded-full bg-white/30 blur-[0.5px]" />
            </div>
          )}

          {/* Bottom Gradient Fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

          {/* Hero Overlay Details */}
          <div className="absolute bottom-4 start-4 end-4 z-10 flex flex-col gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-bold border border-white/25">
                {pin.categories[0]}
              </span>
              <div className="flex items-center gap-1 text-white/90 text-[12px] font-medium drop-shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-aiq" />
                <span>{pin.subtitle}, {pin.country}</span>
              </div>
            </div>
            <h1 className="text-[24px] font-black text-white leading-tight drop-shadow-md">
              {pin.title}
            </h1>
          </div>
        </div>

        {/* Quick Travel Badges Row */}
        <div className="px-4 py-3 bg-sf border-b border-ln grid grid-cols-3 gap-2 text-center">
          <div className="flex flex-col items-center justify-center p-2 rounded-[12px] bg-sb/70 border border-ln">
            <Calendar className="w-4 h-4 text-ia mb-1" />
            <span className="text-[10px] uppercase font-bold text-t3 tracking-wider">
              {copy.screens.discover.pinDetail.bestTimeLabel}
            </span>
            <span className="text-[11.5px] font-bold text-tx mt-0.5 truncate w-full">
              {pin.bestTimeToVisit}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded-[12px] bg-sb/70 border border-ln">
            <Clock className="w-4 h-4 text-aiq mb-1" />
            <span className="text-[10px] uppercase font-bold text-t3 tracking-wider">
              {copy.screens.discover.pinDetail.durationLabel}
            </span>
            <span className="text-[11.5px] font-bold text-tx mt-0.5 truncate w-full">
              {pin.duration}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded-[12px] bg-sb/70 border border-ln">
            <Tag className="w-4 h-4 text-ok mb-1" />
            <span className="text-[10px] uppercase font-bold text-t3 tracking-wider">
              {copy.screens.discover.pinDetail.startingFromLabel}
            </span>
            <span className="text-[11.5px] font-mono font-bold text-tx mt-0.5 truncate w-full tabular-nums">
              Rs {pin.startingPricePKR.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Overview Section */}
        <div className="p-4 flex flex-col gap-2 bg-sf border-b border-ln">
          <h2 className="text-[15px] font-extrabold text-tx tracking-tight">
            {copy.screens.discover.pinDetail.overviewHeading}
          </h2>
          <p className="text-[14px] text-t2 leading-relaxed">
            {pin.description}
          </p>

          {/* Tags */}
          <div className="flex items-center gap-1.5 flex-wrap pt-2">
            {pin.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-[8px] bg-sb text-t2 text-[11px] font-semibold border border-ln"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Key Highlights Section */}
        <div className="p-4 flex flex-col gap-2.5 bg-sf border-b border-ln">
          <h2 className="text-[15px] font-extrabold text-tx tracking-tight flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-ia" />
            {copy.screens.discover.pinDetail.highlightsHeading}
          </h2>
          <div className="flex flex-col gap-2 pt-1">
            {pin.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-2.5 rounded-[12px] bg-sb/60 border border-ln text-start"
              >
                <CheckCircle2 className="w-4 h-4 text-ok flex-shrink-0 mt-0.5" />
                <span className="text-[13px] text-tx font-medium leading-snug">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Deep-link Action Banner */}
        <div className="p-4">
          <div className="p-4 rounded-[18px] bg-gradient-to-br from-sb via-sf to-sb border border-ln shadow-xs flex flex-col gap-3 text-start">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-ia/15 text-ia flex items-center justify-center">
                  <PlaneTakeoff className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] font-bold text-tx">
                    Direct & Connecting Routes
                  </span>
                  <span className="text-[11px] text-t3">
                    Verified real-time fares from KHI, LHE & ISB
                  </span>
                </div>
              </div>
              <Pill variant="brand">
                AI Powered
              </Pill>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={handleBookFlights}
              className="w-full flex items-center justify-center gap-2 shadow-brand"
            >
              <PlaneTakeoff className="w-4 h-4" />
              <span>
                {copy.screens.discover.pinDetail.flightsCta.replace(
                  '{price}',
                  pin.startingPricePKR.toLocaleString()
                )}
              </span>
              <ArrowRight className="w-4 h-4 ms-1" />
            </Button>
          </div>
        </div>

        {/* Related Pins Section */}
        {relatedPins.length > 0 && (
          <div className="p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-extrabold text-tx tracking-tight">
                {copy.screens.discover.pinDetail.relatedHeading}
              </h2>
            </div>

            <div className="columns-2 gap-3 space-y-3">
              {relatedPins.map((relatedPin) => (
                <MasonryTile
                  key={relatedPin.id}
                  title={relatedPin.title}
                  subtitle={relatedPin.country}
                  priceHint={relatedPin.priceHint}
                  aspect={relatedPin.aspect}
                  gradientBackground={relatedPin.gradientBackground}
                  saved={!!savedPinIds[relatedPin.id]}
                  onSaveToggle={() => toggleSavePin(relatedPin.id)}
                  onClick={() => {
                    navigate(`/discover/pin/${relatedPin.id}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fixed Sticky Bottom CTA Bar */}
      <footer className="fixed bottom-0 inset-x-0 p-3.5 bg-sf/95 backdrop-blur-md border-t border-ln flex items-center justify-between gap-3 z-30 max-w-[430px] mx-auto">
        <div className="flex flex-col min-w-0">
          <span className="text-[10.5px] uppercase font-bold text-t3 tracking-wider">
            {copy.screens.discover.pinDetail.startingFromLabel}
          </span>
          <span className="text-[18px] font-mono font-extrabold text-tx leading-tight tabular-nums">
            Rs {pin.startingPricePKR.toLocaleString()}
          </span>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={handleBookFlights}
          className="flex-1 max-w-[240px] shadow-brand"
        >
          <Sparkles className="w-4 h-4 me-1.5" />
          <span>{copy.screens.discover.pinDetail.deepLinkFlightButton}</span>
        </Button>
      </footer>
    </div>
  );
};
