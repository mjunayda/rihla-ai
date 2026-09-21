import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ScanFrame } from '@/components/domain/ScanFrame';
import { Pill } from '@/components/ui/Pill';
import { useKycStore } from '@/store/useKycStore';
import { copy } from '@/copy';

export const KycCaptureStep: React.FC = () => {
  const {
    setStep,
    demoForceCaptureFailure,
    setDemoForceCaptureFailure,
  } = useKycStore();

  // Sequence stages:
  // 0: Edges found (0-750ms)
  // 1: In focus (750-1500ms)
  // 2: Reduce glare (1500-2250ms)
  // 3: Quality verified / Ready (2250-3000ms)
  // 4: Shutter snap + Processing spinner (3000ms+)
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [progress, setProgress] = useState<number>(0);
  const [flashActive, setFlashActive] = useState<boolean>(false);

  const durationMs = 3000;
  const startTimeRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const finishTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const completeCapture = () => {
    setStage(4);
    setProgress(100);
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    // Processing spinner displays for ~600ms before routing to next step
    finishTimeoutRef.current = setTimeout(() => {
      if (demoForceCaptureFailure) {
        setStep('failed');
      } else {
        setStep('liveness');
      }
    }, 600);
  };

  useEffect(() => {
    startTimeRef.current = performance.now();

    const animate = (now: number) => {
      if (!startTimeRef.current) startTimeRef.current = now;
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);

      if (elapsed < 750) {
        setStage(0);
      } else if (elapsed < 1500) {
        setStage(1);
      } else if (elapsed < 2250) {
        setStage(2);
      } else if (elapsed < durationMs) {
        setStage(3);
      } else {
        completeCapture();
        return;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (finishTimeoutRef.current) clearTimeout(finishTimeoutRef.current);
    };
  }, [demoForceCaptureFailure]);

  // SVG Shutter Ring specs
  const strokeWidth = 3.5;
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      id="kyc-capture-screen"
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
            {copy.kyc.capture.title}
          </span>
          <span className="text-[11px] text-t3">
            {copy.kyc.capture.subtitle}
          </span>
        </div>

        {/* Demo Toggle for forced failure testing */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFlashActive(!flashActive)}
            aria-label={copy.kyc.capture.flashAria}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer active:scale-95 ${
              flashActive
                ? 'bg-wn/20 border-wn text-wn'
                : 'bg-sb border-ln text-t3 hover:text-tx'
            }`}
          >
            <Zap className="w-4 h-4" />
          </button>

          <button
            type="button"
            id="kyc-demo-failure-toggle"
            onClick={() => setDemoForceCaptureFailure(!demoForceCaptureFailure)}
            className={`text-[10px] font-mono font-bold px-2 py-1 rounded-full border transition-all cursor-pointer ${
              demoForceCaptureFailure
                ? 'bg-er-bg text-er border-er/50 shadow-sm'
                : 'bg-sb text-t3 border-ln hover:text-tx'
            }`}
          >
            {demoForceCaptureFailure
              ? copy.kyc.capture.demoToggleFailed
              : copy.kyc.capture.demoTogglePass}
          </button>
        </div>
      </div>

      {/* Main Viewfinder Section */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4 my-auto relative max-w-[390px] mx-auto w-full">
        {/* Dynamic Quality Status Pills Animating in Sequence */}
        <div
          id="kyc-quality-pills-bar"
          className="flex items-center justify-center gap-2 min-h-[32px] flex-wrap z-20 transition-all duration-300"
        >
          {stage === 0 && (
            <Pill
              variant="success"
              icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok animate-pulse" />}
              className="text-[11px] py-1 px-3 shadow-sm transition-all"
            >
              {copy.kyc.capture.edgesFound}
            </Pill>
          )}

          {stage === 1 && (
            <>
              <Pill
                variant="success"
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok" />}
                className="text-[11px] py-1 px-3 shadow-sm"
              >
                {copy.kyc.capture.edgesFound}
              </Pill>
              <Pill
                variant="success"
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok animate-pulse" />}
                className="text-[11px] py-1 px-3 shadow-sm transition-all"
              >
                {copy.kyc.capture.inFocus}
              </Pill>
            </>
          )}

          {stage === 2 && (
            <>
              <Pill
                variant="success"
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok" />}
                className="text-[11px] py-1 px-3 shadow-sm"
              >
                {copy.kyc.capture.inFocus}
              </Pill>
              <Pill
                variant="warning"
                icon={<AlertTriangle className="w-3.5 h-3.5 text-wn animate-bounce" />}
                className="text-[11px] py-1 px-3 shadow-sm transition-all"
              >
                {copy.kyc.capture.reduceGlare}
              </Pill>
            </>
          )}

          {stage === 3 && (
            <>
              <Pill
                variant="success"
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok" />}
                className="text-[11px] py-1 px-3 shadow-sm"
              >
                {copy.kyc.capture.inFocus}
              </Pill>
              <Pill
                variant="success"
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok" />}
                className="text-[11px] py-1 px-3 shadow-sm transition-all"
              >
                {copy.kyc.capture.qualityPass}
              </Pill>
            </>
          )}

          {stage === 4 && (
            <Pill
              variant="ai"
              icon={<RefreshCw className="w-3.5 h-3.5 text-aiq animate-spin" />}
              className="text-[11px] py-1 px-3 shadow-sm"
            >
              {copy.kyc.capture.processing}
            </Pill>
          )}
        </div>

        {/* ScanFrame Viewport */}
        <div className="w-full relative shadow-2xl rounded-[18px]">
          <ScanFrame
            statusLabel={
              stage === 4
                ? copy.kyc.capture.processing
                : stage === 2
                ? 'REDUCING GLARE'
                : 'ALIGNING'
            }
            isScanning={stage !== 4}
            className="border-ls shadow-brand"
          />

          {/* Flash / shutter snapshot flash effect */}
          {stage === 4 && (
            <div className="absolute inset-0 bg-white/30 rounded-[16px] pointer-events-none animate-pulse" />
          )}

          {/* Torch active overlay */}
          {flashActive && (
            <div className="absolute inset-0 bg-amber-100/10 rounded-[16px] pointer-events-none" />
          )}
        </div>

        {/* Helper Hint */}
        <div className="text-center text-[11.5px] font-mono text-t3 flex items-center gap-1.5 mt-1">
          <Sparkles className="w-3.5 h-3.5 text-aiq" />
          <span>{copy.kyc.capture.autoCaptureHint}</span>
        </div>
      </div>

      {/* Bottom Shutter & Controls Section */}
      <div className="flex flex-col items-center gap-3 pt-2 z-20">
        {/* Shutter Ring Button */}
        <div className="relative flex items-center justify-center">
          {/* Circular SVG Ring Countdown */}
          <svg className="w-[74px] h-[74px] -rotate-90 pointer-events-none">
            <circle
              cx="37"
              cy="37"
              r={radius}
              stroke="var(--ln)"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            <circle
              cx="37"
              cy="37"
              r={radius}
              stroke="var(--aiq)"
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-75 ease-linear"
            />
          </svg>

          {/* Center Trigger Button */}
          <button
            type="button"
            id="kyc-shutter-btn"
            onClick={completeCapture}
            aria-label={copy.kyc.capture.shutterAria}
            className="absolute w-[56px] h-[56px] rounded-full bg-sb border-2 border-aiq hover:bg-aiq/15 text-tx flex items-center justify-center cursor-pointer transition-transform active:scale-90 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aiq"
          >
            <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-tr from-aiq to-ia flex items-center justify-center shadow-inner" />
          </button>
        </div>

        {/* Enter manually fallback option */}
        <button
          type="button"
          id="kyc-enter-manually-link"
          onClick={() => setStep('review')}
          className="text-[12.5px] font-semibold text-t3 hover:text-tx py-1.5 px-4 rounded-full transition-colors cursor-pointer active:scale-95"
        >
          {copy.kyc.capture.enterManually}
        </button>
      </div>
    </div>
  );
};
