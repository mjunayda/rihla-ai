import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  User,
} from 'lucide-react';
import { Pill } from '@/components/ui/Pill';
import { useKycStore } from '@/store/useKycStore';
import { copy } from '@/copy';

export const KycLivenessStep: React.FC = () => {
  const { setStep } = useKycStore();

  // 3 segments: 0 (Center face), 1 (Turn left), 2 (Hold still)
  const [segment, setSegment] = useState<0 | 1 | 2>(0);
  const [segmentProgress, setSegmentProgress] = useState<number>(0);
  const startTimeRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const segmentDurationMs = 2000;
  const totalDurationMs = segmentDurationMs * 3; // 6000ms

  useEffect(() => {
    startTimeRef.current = performance.now();

    const animate = (now: number) => {
      if (!startTimeRef.current) startTimeRef.current = now;
      const elapsed = now - startTimeRef.current;

      const currentSeg = Math.min(2, Math.floor(elapsed / segmentDurationMs)) as 0 | 1 | 2;
      setSegment(currentSeg);

      const withinSegElapsed = elapsed % segmentDurationMs;
      const segPct = Math.min(100, (withinSegElapsed / segmentDurationMs) * 100);
      setSegmentProgress(segPct);

      if (elapsed >= totalDurationMs) {
        // Complete liveness and advance to review
        setStep('review');
        return;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [setStep]);

  return (
    <div
      id="kyc-liveness-screen"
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
            {copy.kyc.liveness.title}
          </span>
          <span className="text-[11px] text-t3">
            {copy.kyc.liveness.subtitle}
          </span>
        </div>

        {/* Quick Dev Skip Button */}
        <button
          type="button"
          id="kyc-liveness-skip-btn"
          onClick={() => setStep('review')}
          className="text-[11px] font-semibold text-aiq bg-aiq/10 hover:bg-aiq/20 px-2.5 py-1 rounded-full border border-aiq/30 transition-colors cursor-pointer"
        >
          {copy.kyc.liveness.skipDev}
        </button>
      </div>

      {/* 3 Progress Segments Header */}
      <div className="flex flex-col gap-2 max-w-[340px] mx-auto w-full z-20 mt-1">
        <div className="grid grid-cols-3 gap-2">
          {/* Segment 1 */}
          <div className="h-1.5 rounded-full bg-sb border border-ln overflow-hidden">
            <div
              className={`h-full transition-all duration-100 ${
                segment > 0
                  ? 'w-full bg-ok'
                  : segment === 0
                  ? 'bg-aiq'
                  : 'w-0'
              }`}
              style={{
                width: segment > 0 ? '100%' : segment === 0 ? `${segmentProgress}%` : '0%',
              }}
            />
          </div>

          {/* Segment 2 */}
          <div className="h-1.5 rounded-full bg-sb border border-ln overflow-hidden">
            <div
              className={`h-full transition-all duration-100 ${
                segment > 1
                  ? 'w-full bg-ok'
                  : segment === 1
                  ? 'bg-aiq'
                  : 'w-0'
              }`}
              style={{
                width: segment > 1 ? '100%' : segment === 1 ? `${segmentProgress}%` : '0%',
              }}
            />
          </div>

          {/* Segment 3 */}
          <div className="h-1.5 rounded-full bg-sb border border-ln overflow-hidden">
            <div
              className={`h-full transition-all duration-100 ${
                segment === 2 ? 'bg-aiq' : 'w-0'
              }`}
              style={{
                width: segment === 2 ? `${segmentProgress}%` : '0%',
              }}
            />
          </div>
        </div>

        <div className="flex justify-between items-center text-[11px] font-mono text-t3 px-0.5">
          <span className={segment === 0 ? 'text-aiq font-bold' : segment > 0 ? 'text-ok' : ''}>
            1. Center
          </span>
          <span className={segment === 1 ? 'text-aiq font-bold' : segment > 1 ? 'text-ok' : ''}>
            2. Turn Left
          </span>
          <span className={segment === 2 ? 'text-aiq font-bold' : ''}>
            3. Analyzing
          </span>
        </div>
      </div>

      {/* Main Oval Biometric Section */}
      <div className="flex-1 flex flex-col items-center justify-center gap-5 my-auto relative max-w-[390px] mx-auto w-full">
        {/* Biometric Prompt Badge */}
        <div className="z-20">
          <Pill
            variant={segment === 1 ? 'brand' : 'ai'}
            className="text-[12px] py-1 px-3.5 shadow-sm transition-all"
            icon={
              segment === 2 ? (
                <Sparkles className="w-3.5 h-3.5 text-aiq animate-spin" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5" />
              )
            }
          >
            {segment === 0 && copy.kyc.liveness.segment1}
            {segment === 1 && copy.kyc.liveness.segment2}
            {segment === 2 && copy.kyc.liveness.segment3}
          </Pill>
        </div>

        {/* Oval Frame with Rotating Arc */}
        <div className="relative w-[230px] h-[300px] flex items-center justify-center">
          {/* Rotating Arc SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none animate-spin" style={{ animationDuration: '3.5s' }}>
            <ellipse
              cx="115"
              cy="150"
              rx="105"
              ry="140"
              fill="none"
              stroke="var(--ln)"
              strokeWidth="2.5"
              opacity="0.5"
            />
            <ellipse
              cx="115"
              cy="150"
              rx="105"
              ry="140"
              fill="none"
              stroke="var(--aiq)"
              strokeWidth="4"
              strokeDasharray="140 320"
              strokeLinecap="round"
              className="drop-shadow-[0_0_8px_var(--aiq)]"
            />
          </svg>

          {/* Oval Viewfinder Container */}
          <div
            id="kyc-liveness-oval"
            className="w-[210px] h-[280px] rounded-[105px/140px] bg-sf/30 border-2 border-aiq/40 backdrop-blur-sm overflow-hidden flex flex-col items-center justify-center relative shadow-2xl"
          >
            {/* Subtle face guide watermark */}
            <div className="flex flex-col items-center justify-center opacity-30 text-t3 pointer-events-none">
              <User className="w-24 h-24 stroke-1" />
            </div>

            {/* Turn head left visual direction indicator during segment 1 */}
            {segment === 1 && (
              <div className="absolute inset-0 flex items-center justify-start ps-4 pointer-events-none animate-pulse">
                <div className="w-10 h-10 rounded-full bg-aiq/20 border border-aiq flex items-center justify-center text-aiq">
                  <ArrowRight className="w-5 h-5 rotate-180" />
                </div>
              </div>
            )}

            {/* Depth scanning mesh lines */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--aiq)_0%,_transparent_75%)] opacity-10 pointer-events-none" />
          </div>
        </div>

        {/* Primary User Prompt (SPEC / USER REQUEST: "Turn your head slowly left") */}
        <div className="text-center flex flex-col items-center gap-1 z-20">
          <h2
            id="kyc-liveness-prompt"
            className="text-[18px] font-extrabold text-tx tracking-tight"
          >
            {segment === 1
              ? copy.kyc.liveness.turnHeadPrompt
              : segment === 0
              ? copy.kyc.liveness.segment1
              : copy.kyc.liveness.segment3}
          </h2>
          <span className="text-[12.5px] text-t2 max-w-[280px]">
            {copy.kyc.liveness.analyzing}
          </span>
        </div>
      </div>

      {/* Bottom Status / Indicator */}
      <div className="flex items-center justify-center py-2 z-20">
        <span className="text-[11.5px] font-mono text-t3 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-ok" />
          <span>Biometric Liveness Active · 30 FPS</span>
        </span>
      </div>
    </div>
  );
};
