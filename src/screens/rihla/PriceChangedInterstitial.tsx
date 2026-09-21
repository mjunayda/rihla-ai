import React from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export interface PriceChangedInterstitialProps {
  isOpen?: boolean;
}

export const PriceChangedInterstitial: React.FC<PriceChangedInterstitialProps> = ({ isOpen = true }) => {
  const {
    originalPricePKR,
    updatedPricePKR,
    priceDeltaPKR,
    acceptPriceChange,
    rejectPriceChange,
  } = useBookingStore();

  if (!isOpen) return null;

  const c = copy.screens.rihla.priceChanged;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      className="fixed inset-0 z-50 bg-dim-backdrop backdrop-blur-md flex items-center justify-center p-4 select-none animate-modal-pop"
    >
      <div className="w-full max-w-[360px] bg-sf border border-ln rounded-[24px] p-6 shadow-2xl flex flex-col gap-5">
        {/* Header Icon + Pill */}
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-full bg-wn/15 border border-wn/30 flex items-center justify-center text-wn">
            <AlertTriangle className="w-6 h-6 text-wn" />
          </div>
          <Pill variant="warning" className="text-[10px] font-bold uppercase tracking-wider">
            {c.badge}
          </Pill>
        </div>

        {/* Title & Subtitle */}
        <div className="flex flex-col gap-1 text-start">
          <h2 className="text-[20px] font-extrabold text-tx tracking-tight">
            {c.title}
          </h2>
          <p className="text-[13px] text-t2 leading-relaxed">
            {c.explanation}
          </p>
        </div>

        {/* Explicit Price Delta Box per Requirement 6 */}
        <div className="w-full rounded-[18px] bg-sb border border-ln p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-t3 tracking-wider">
              Live Fare Delta
            </span>
            <span className="text-[11px] font-mono font-bold text-wn bg-wn/15 px-2 py-0.5 rounded-full">
              +Rs {priceDeltaPKR.toLocaleString()}
            </span>
          </div>

          <div className="flex items-baseline justify-between pt-1">
            <div className="flex flex-col">
              <span className="text-[11.5px] text-t3">{c.oldPriceLabel}</span>
              <span className="font-mono text-[14px] text-t3 line-through tabular-nums">
                Rs {originalPricePKR.toLocaleString()}
              </span>
            </div>

            <ArrowRight className="w-4 h-4 text-t3 mb-1" />

            <div className="flex flex-col text-end">
              <span className="text-[11.5px] font-semibold text-tx">{c.newPriceLabel}</span>
              <span className="font-mono text-[18px] font-extrabold text-tx tabular-nums">
                Rs {updatedPricePKR.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Explicit Delta String Callout */}
          <div className="pt-2 border-t border-ln/60 text-center">
            <span className="font-mono text-[12px] font-bold text-tx">
              Price changed: Rs {originalPricePKR.toLocaleString()} → Rs {updatedPricePKR.toLocaleString()}, +Rs {priceDeltaPKR.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2.5 pt-1">
          <Button
            variant="primary"
            size="lg"
            onClick={acceptPriceChange}
            className="w-full flex items-center justify-center gap-2 shadow-brand"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{c.acceptCta}</span>
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={rejectPriceChange}
            className="w-full flex items-center justify-center gap-2 text-tx"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{c.pickAnotherCta}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
