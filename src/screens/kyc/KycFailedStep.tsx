import React from 'react';
import {
  X,
  AlertCircle,
  RotateCcw,
  Edit3,
  HelpCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { useKycStore } from '@/store/useKycStore';
import { copy } from '@/copy';

export const KycFailedStep: React.FC = () => {
  const { setStep, setDemoForceCaptureFailure } = useKycStore();

  const handleRetake = () => {
    // Retake always succeeds on retry per requirement
    setDemoForceCaptureFailure(false);
    setStep('capture');
  };

  const handleEnterManually = () => {
    setStep('review');
  };

  return (
    <div
      id="kyc-failed-screen"
      className="dark fixed inset-0 z-50 bg-bg text-tx flex flex-col justify-between p-4 select-none"
      style={{
        paddingTop: 'max(16px, env(safe-area-inset-top))',
        paddingBottom: 'max(24px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between z-20 pb-2">
        <button
          type="button"
          onClick={() => setStep('explainer')}
          aria-label={copy.kyc.explainer.closeAria}
          className="w-9 h-9 rounded-full bg-sb border border-ln flex items-center justify-center text-t2 hover:text-tx hover:border-ls transition-colors cursor-pointer active:scale-95"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center">
          <span className="text-[15px] font-bold text-tx">
            {copy.kyc.failed.title}
          </span>
          <Pill variant="error" className="text-[10px] font-mono mt-0.5 py-0.5">
            OCR CONFIDENCE &lt; 40%
          </Pill>
        </div>

        <div className="w-9" />
      </div>

      {/* Center Viewport: Blurred frame + 4 RED corners */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4 my-auto relative max-w-[390px] mx-auto w-full">
        {/* Frame with blurred content and RED corners */}
        <div
          id="kyc-failed-scan-frame"
          className="relative w-full aspect-[1.55/1] rounded-[18px] bg-sf/40 border-2 border-er/60 overflow-hidden flex flex-col justify-between p-4 shadow-lg shadow-er/10"
        >
          {/* 4 RED corners (3px thickness) */}
          <div className="absolute top-2 start-2 w-6 h-6 border-t-[3px] border-s-[3px] border-er rounded-ss-[6px] pointer-events-none z-20" />
          <div className="absolute top-2 end-2 w-6 h-6 border-t-[3px] border-e-[3px] border-er rounded-se-[6px] pointer-events-none z-20" />
          <div className="absolute bottom-2 start-2 w-6 h-6 border-b-[3px] border-s-[3px] border-er rounded-es-[6px] pointer-events-none z-20" />
          <div className="absolute bottom-2 end-2 w-6 h-6 border-b-[3px] border-e-[3px] border-er rounded-ee-[6px] pointer-events-none z-20" />

          {/* Blurred inner content simulator */}
          <div className="absolute inset-0 filter blur-[3px] opacity-40 bg-gradient-to-b from-sb/90 via-sf to-bg pointer-events-none flex flex-col justify-between p-4">
            <div className="h-3 w-32 bg-t3/40 rounded" />
            <div className="h-16 w-24 mx-auto border border-dashed border-t3/50 rounded" />
            <div className="space-y-1">
              <div className="h-2.5 w-full bg-t3/40 rounded" />
              <div className="h-2.5 w-3/4 bg-t3/40 rounded" />
            </div>
          </div>

          {/* Top Frame Header with Error Badge */}
          <div className="flex items-center justify-between z-10">
            <span className="text-[10px] font-mono font-bold tracking-widest text-er uppercase">
              ISLAMIC REPUBLIC OF PAKISTAN · PASSPORT
            </span>
            <span className="text-[10.5px] font-bold font-mono text-er bg-er-bg px-2 py-0.5 rounded-full border border-er/40">
              UNREADABLE
            </span>
          </div>

          {/* Center Alert Icon over blur */}
          <div className="flex flex-col items-center justify-center my-auto z-10 gap-1.5">
            <div className="w-12 h-12 rounded-full bg-er-bg border border-er/50 flex items-center justify-center text-er shadow-md">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>

          {/* Bottom MRZ Error Placeholder */}
          <div className="z-10 bg-sb/90 border border-er/40 rounded-[8px] px-2.5 py-1.5 text-center">
            <span className="font-mono text-[11px] font-bold text-er tracking-wider">
              --- MRZ CHECKSUM MISMATCH ---
            </span>
          </div>
        </div>

        {/* Error Card: "Too blurry to read — rest the phone on a flat surface" */}
        <div
          id="kyc-error-card"
          className="w-full bg-sf border-2 border-er/50 rounded-[18px] p-4 flex flex-col gap-2.5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-er">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <h2 className="text-[15px] font-extrabold text-tx leading-tight">
              {copy.kyc.failed.errorTitle}
            </h2>
          </div>

          <p className="text-[13px] text-tx font-medium leading-relaxed ps-7">
            {copy.kyc.failed.errorCard}
          </p>

          <div className="flex items-start gap-2 pt-1 border-t border-ln text-t3 text-[11.5px] ps-1">
            <HelpCircle className="w-3.5 h-3.5 text-aiq mt-0.5 flex-shrink-0" />
            <span>{copy.kyc.failed.tip}</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA Actions */}
      <div className="flex flex-col gap-2.5 pt-2 z-20 max-w-[390px] mx-auto w-full">
        <Button
          id="kyc-retake-btn"
          variant="primary"
          size="lg"
          onClick={handleRetake}
          className="w-full shadow-brand"
        >
          <RotateCcw className="w-4 h-4 me-2" />
          {copy.kyc.failed.retakeBtn}
        </Button>

        <Button
          id="kyc-enter-manually-btn"
          variant="neutral"
          size="md"
          onClick={handleEnterManually}
          className="w-full border border-ln"
        >
          <Edit3 className="w-4 h-4 me-2 text-t2" />
          {copy.kyc.failed.enterManuallyBtn}
        </Button>
      </div>
    </div>
  );
};
