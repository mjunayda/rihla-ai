import React, { useEffect } from 'react';
import { RefreshCw, Plane, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export interface RepricingInterstitialProps {
  onBack?: () => void;
}

export const RepricingInterstitial: React.FC<RepricingInterstitialProps> = ({ onBack }) => {
  const { selectedFlight, finishRepricing, openReviewScreen } = useBookingStore();

  useEffect(() => {
    // 2s repricing interstitial timer per requirement 1
    const timer = setTimeout(() => {
      finishRepricing();
    }, 2000);

    return () => clearTimeout(timer);
  }, [finishRepricing]);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      openReviewScreen();
    }
  };

  const c = copy.screens.rihla.repricing;
  const airlineName = selectedFlight?.airline.name || 'Emirates';
  const flightCode = selectedFlight?.outbound.flightNumber || 'EK-603';
  const price = selectedFlight?.totalPricePKR || 164500;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-md flex flex-col justify-between p-6 select-none animate-modal-pop"
    >
      {/* Top spacing */}
      <div className="flex items-center justify-between">
        <Pill variant="ai" className="text-[10px] uppercase font-bold tracking-wider">
          GDS INVENTORY CHECK
        </Pill>
        <span className="text-[11px] font-mono text-t3">{c.durationNotice}</span>
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center text-center max-w-[340px] mx-auto w-full my-auto">
        {/* Animated Radar / Pulsing Indicator */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-full bg-aiq/15 border border-aiq/30 flex items-center justify-center text-aiq animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <RefreshCw className="w-9 h-9 text-aiq animate-spin" style={{ animationDuration: '2s' }} />
          </div>
        </div>

        <h1 className="text-[22px] font-extrabold text-tx tracking-tight mb-2">
          {c.title}
        </h1>
        <p className="text-[13.5px] text-t2 leading-relaxed mb-6">
          {c.subtitle}
        </p>

        {/* Flight & Fare Snapshot */}
        <div className="w-full bg-sf border border-ln rounded-[18px] p-4 text-start flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[8px] bg-sb border border-ln flex items-center justify-center text-ia">
                <Plane className="w-4 h-4" />
              </div>
              <span className="text-[13px] font-bold text-tx">
                {airlineName} · {flightCode}
              </span>
            </div>
            <span className="text-[11px] font-mono text-t3">2 Adults</span>
          </div>

          <div className="h-px bg-ln w-full" />

          <div className="flex items-center justify-between">
            <span className="text-[12px] text-t2 font-medium">{c.lockedFare}</span>
            <span className="font-mono text-[16px] font-extrabold text-tx tabular-nums">
              Rs {price.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-ok">
            <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{c.airlineHold}</span>
          </div>
        </div>

        {/* Indeterminate linear progress bar */}
        <div className="w-full mt-6 flex flex-col gap-1.5">
          <div className="w-full h-1 bg-ln rounded-full overflow-hidden">
            <div
              className="h-full bg-grad rounded-full animate-pulse"
              style={{ width: '80%' }}
            />
          </div>
          <span className="text-[11px] text-t3 font-mono">{c.checkingStep}</span>
        </div>
      </div>

      {/* Bottom Dismiss / Back */}
      <div className="w-full max-w-[340px] mx-auto pt-4">
        <Button
          variant="neutral"
          size="md"
          onClick={handleBack}
          className="w-full text-t2 hover:text-tx"
        >
          {c.backToReview}
        </Button>
      </div>
    </div>
  );
};
