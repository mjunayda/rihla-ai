import React, { useState, useEffect } from 'react';
import { Plane, ShieldAlert } from 'lucide-react';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Pill } from '@/components/ui/Pill';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export const IssuingScreen: React.FC = () => {
  const {
    selectedFlight,
    demoForceFailedIssuance,
    completeIssuingSuccess,
    completeIssuingFailure,
  } = useBookingStore();

  const [progress, setProgress] = useState(10);
  const c = copy.screens.rihla.issuing;

  useEffect(() => {
    // 3s animated progress bar (0% -> 100%)
    const startTime = Date.now();
    const duration = 3000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentPct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(currentPct);

      if (elapsed >= duration) {
        clearInterval(interval);
        // Complete issuing based on demo flag
        if (demoForceFailedIssuance) {
          completeIssuingFailure();
        } else {
          completeIssuingSuccess();
        }
      }
    }, 60);

    return () => clearInterval(interval);
  }, [demoForceFailedIssuance, completeIssuingSuccess, completeIssuingFailure]);

  const getStepText = () => {
    if (progress < 35) return c.step1;
    if (progress < 75) return c.step2;
    return c.step3;
  };

  const airlineName = selectedFlight?.airline.name || 'Emirates';
  const flightNumber = selectedFlight?.outbound.flightNumber || 'EK-603';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      className="fixed inset-0 z-50 bg-bg/98 backdrop-blur-lg flex flex-col justify-between p-6 select-none animate-modal-pop"
    >
      {/* Top Bar Indicator */}
      <div className="flex items-center justify-between">
        <Pill variant="brand" className="text-[10px] font-bold uppercase tracking-wider">
          LIVE GDS ISSUANCE
        </Pill>
        <span className="font-mono text-[12px] font-bold text-ia tabular-nums">
          {progress}%
        </span>
      </div>

      {/* Main Issuing Center Piece */}
      <div className="flex flex-col items-center text-center max-w-[340px] mx-auto w-full my-auto gap-6">
        {/* Animated Flying Airplane Icon with Orbiting Glow */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-ia/10 border border-ia/30 flex items-center justify-center text-ia animate-pulse shadow-brand" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Plane className="w-10 h-10 text-ia animate-bounce" style={{ animationDuration: '1.8s' }} />
          </div>
        </div>

        {/* Primary Alert Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-[20px] font-extrabold text-tx tracking-tight leading-snug">
            {c.title}
          </h1>
          <p className="text-[13px] text-t3 leading-relaxed">
            {airlineName} ({flightNumber}) · 2 Passengers
          </p>
        </div>

        {/* Progress Bar (SPEC §5: 4px track --ln, --grad fill) */}
        <div className="w-full flex flex-col gap-2.5">
          <ProgressBar
            value={progress}
            max={100}
            className="w-full"
          />
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-aiq animate-ping" />
            <p className="text-[12px] font-mono font-medium text-t2 transition-all">
              {getStepText()}
            </p>
          </div>
        </div>
      </div>

      {/* Safety Notice Footer */}
      <div className="w-full max-w-[340px] mx-auto text-center">
        <div className="flex items-center justify-center gap-2 p-3 rounded-[14px] bg-sb border border-ln text-[11.5px] text-t3">
          <ShieldAlert className="w-4 h-4 text-ia flex-shrink-0" />
          <span>Do not navigate away or switch apps while ticketing settles.</span>
        </div>
      </div>
    </div>
  );
};
