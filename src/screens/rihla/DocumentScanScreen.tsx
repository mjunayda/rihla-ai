import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle2, AlertTriangle, Sparkles, RefreshCw } from 'lucide-react';
import { ScanFrame } from '@/components/domain/ScanFrame';
import { Pill } from '@/components/ui/Pill';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export interface DocumentScanScreenProps {
  isOpen: boolean;
  onClose: () => void;
  paxIndex: number;
}

export const DocumentScanScreen: React.FC<DocumentScanScreenProps> = ({
  isOpen,
  onClose,
  paxIndex,
}) => {
  const { applyScannedDocument } = useBookingStore();

  // Animation stages: 0 (edges found) -> 1 (in focus) -> 2 (reduce glare) -> 3 (quality verified) -> 4 (processing)
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [progress, setProgress] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const durationMs = 2500;

  const handleCaptureComplete = () => {
    setStage(4); // Processing state
    timerRef.current = setTimeout(() => {
      const isLeadPax = paxIndex === 0;
      applyScannedDocument(paxIndex, {
        givenNames: isLeadPax ? 'MUHAMMAD JUNAID' : 'FATIMA NOOR',
        surname: 'ASGHAR',
        dateOfBirth: isLeadPax ? '14/08/1992' : '22/03/1995',
        nationality: 'PAKISTAN (PAK)',
        documentType: 'Passport',
        documentNumber: isLeadPax ? 'AB1234567' : 'CD9876543',
        expiryDate: isLeadPax ? '30/09/2028' : '15/12/2030',
      });
      onClose();
    }, 450);
  };

  useEffect(() => {
    if (!isOpen) {
      setStage(0);
      setProgress(0);
      startTimeRef.current = null;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    startTimeRef.current = performance.now();

    const animate = (now: number) => {
      if (!startTimeRef.current) startTimeRef.current = now;
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);

      if (elapsed < 700) {
        setStage(0);
      } else if (elapsed < 1400) {
        setStage(1);
      } else if (elapsed < 2000) {
        setStage(2);
      } else if (elapsed < 2500) {
        setStage(3);
      } else {
        handleCaptureComplete();
        return;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isOpen, paxIndex]);

  if (!isOpen) return null;

  // SVG Shutter Ring specs
  const strokeWidth = 3.5;
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.screens.rihla.documentScan.title}
      className="dark fixed inset-0 z-50 bg-bg text-tx flex flex-col justify-between p-4 sm:p-5 select-none animate-modal-pop"
      style={{
        paddingTop: 'max(16px, env(safe-area-inset-top))',
        paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between z-20 pb-2">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-[16px] font-bold text-tx">
              {copy.screens.rihla.documentScan.title}
            </span>
            <Pill variant="brand" className="text-[9px] px-1.5 py-0.5">
              Pax {paxIndex + 1}
            </Pill>
          </div>
          <span className="text-[12px] text-t3 mt-0.5">
            {copy.screens.rihla.documentScan.subtitle}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={copy.screens.rihla.documentScan.closeAria}
          className="w-9 h-9 rounded-full bg-sb border border-ln flex items-center justify-center text-t2 hover:text-tx hover:border-ls transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Viewfinder Section */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4 my-auto relative max-w-[390px] mx-auto w-full">
        {/* Dynamic Quality Status Pills Animating in Sequence */}
        <div className="flex items-center justify-center gap-2 min-h-[32px] flex-wrap z-20 transition-all duration-300">
          {stage === 0 && (
            <Pill
              variant="success"
              icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok animate-pulse" />}
              className="text-[11px] py-1 px-3 shadow-sm transition-all"
            >
              {copy.screens.rihla.documentScan.edgesFound}
            </Pill>
          )}

          {stage === 1 && (
            <>
              <Pill
                variant="success"
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok" />}
                className="text-[11px] py-1 px-3 shadow-sm transition-all"
              >
                {copy.screens.rihla.documentScan.edgesFound}
              </Pill>
              <Pill
                variant="success"
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok animate-pulse" />}
                className="text-[11px] py-1 px-3 shadow-sm transition-all"
              >
                {copy.screens.rihla.documentScan.inFocus}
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
                {copy.screens.rihla.documentScan.inFocus}
              </Pill>
              <Pill
                variant="warning"
                icon={<AlertTriangle className="w-3.5 h-3.5 text-wn animate-bounce" />}
                className="text-[11px] py-1 px-3 shadow-sm transition-all"
              >
                {copy.screens.rihla.documentScan.reduceGlare}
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
                {copy.screens.rihla.documentScan.inFocus}
              </Pill>
              <Pill
                variant="success"
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-ok" />}
                className="text-[11px] py-1 px-3 shadow-sm transition-all"
              >
                {copy.screens.rihla.documentScan.qualityPass}
              </Pill>
            </>
          )}

          {stage === 4 && (
            <Pill
              variant="ai"
              icon={<RefreshCw className="w-3.5 h-3.5 text-aiq animate-spin" />}
              className="text-[11px] py-1 px-3 shadow-sm"
            >
              {copy.screens.rihla.documentScan.processing}
            </Pill>
          )}
        </div>

        {/* ScanFrame Viewport */}
        <div className="w-full relative shadow-2xl rounded-[18px]">
          <ScanFrame
            statusLabel={
              stage === 4
                ? copy.screens.rihla.documentScan.processing
                : stage === 2
                ? 'ADJUSTING'
                : 'ALIGNING'
            }
            isScanning={stage !== 4}
            className="border-ls shadow-brand"
          />

          {/* Flash/Shutter overlay on capture */}
          {stage === 4 && (
            <div className="absolute inset-0 bg-white/20 rounded-[16px] pointer-events-none animate-pulse" />
          )}
        </div>

        {/* Live helper status note */}
        <div className="text-center text-[11.5px] font-mono text-t3 flex items-center gap-1.5 mt-1">
          <Sparkles className="w-3.5 h-3.5 text-aiq" />
          <span>{copy.screens.rihla.documentScan.autoCaptureHint}</span>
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

          {/* Center Trigger Button (can also be tapped manually) */}
          <button
            type="button"
            onClick={handleCaptureComplete}
            aria-label={copy.screens.rihla.documentScan.manualCaptureAria}
            className="absolute w-[56px] h-[56px] rounded-full bg-sb border-2 border-aiq hover:bg-aiq/15 text-tx flex items-center justify-center cursor-pointer transition-transform active:scale-90 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aiq"
          >
            <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-tr from-aiq to-ia flex items-center justify-center shadow-inner" />
          </button>
        </div>

        {/* Enter manually fallback option */}
        <button
          type="button"
          onClick={onClose}
          className="text-[12.5px] font-semibold text-t3 hover:text-tx py-2 px-4 rounded-full transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ia"
        >
          {copy.screens.rihla.documentScan.enterManually}
        </button>
      </div>
    </div>
  );
};
