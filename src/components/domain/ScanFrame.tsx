import React from 'react';
import { copy } from '@/copy';

export interface ScanFrameProps {
  mrzLines?: [string, string];
  isScanning?: boolean;
  statusLabel?: string;
  documentType?: string;
  className?: string;
  id?: string;
}

export const ScanFrame: React.FC<ScanFrameProps> = ({
  mrzLines = [
    'P<PAKASGHAR<<MUHAMMAD<JUNAID<<<<<<<<<<<<<<<<<<',
    'AB12345674PAK9204153M2610126<<<<<<<<<<<<<<02',
  ],
  isScanning = true,
  statusLabel = copy.domain.scanFrame.qualityPass,
  documentType = 'ISLAMIC REPUBLIC OF PAKISTAN · PASSPORT',
  className = '',
  id,
}) => {
  return (
    <div
      id={id}
      className={`relative w-full aspect-[1.55/1] rounded-[16px] bg-sf/60 border border-ln overflow-hidden flex flex-col justify-between p-4 select-none backdrop-blur-sm ${className}`}
    >
      {/* 4 Cyan Corners (3px thickness, rounded tips) */}
      <div className="absolute top-2 start-2 w-5 h-5 border-t-[3px] border-s-[3px] border-aiq rounded-ss-[6px] pointer-events-none z-20" />
      <div className="absolute top-2 end-2 w-5 h-5 border-t-[3px] border-e-[3px] border-aiq rounded-se-[6px] pointer-events-none z-20" />
      <div className="absolute bottom-2 start-2 w-5 h-5 border-b-[3px] border-s-[3px] border-aiq rounded-es-[6px] pointer-events-none z-20" />
      <div className="absolute bottom-2 end-2 w-5 h-5 border-b-[3px] border-e-[3px] border-aiq rounded-ee-[6px] pointer-events-none z-20" />

      {/* Sweeping scan line (16% <-> 84% over 2.4s) */}
      {isScanning && (
        <div className="absolute inset-x-3 pointer-events-none z-10 animate-scan-line">
          {/* Cyan scan beam */}
          <div className="w-full h-[2.5px] bg-gradient-to-r from-transparent via-aiq to-transparent shadow-[0_0_12px_var(--aiq)]" />
          {/* Subtle cyan trailing gradient */}
          <div className="w-full h-8 bg-gradient-to-t from-aiq/15 to-transparent pointer-events-none -mt-8" />
        </div>
      )}

      {/* Frame Top Header */}
      <div className="flex items-center justify-between z-10">
        <span className="text-[10px] font-mono font-bold tracking-widest text-t3 uppercase truncate max-w-[200px]">
          {documentType}
        </span>
        <span className="text-[10.5px] font-bold font-mono text-aiq bg-aiq/10 px-2 py-0.5 rounded-full border border-aiq/25">
          {statusLabel}
        </span>
      </div>

      {/* Frame Center: Subtle document placeholder watermark */}
      <div className="flex items-center justify-center my-auto opacity-20 pointer-events-none">
        <div className="w-24 h-16 rounded-[8px] border border-dashed border-t3 flex items-center justify-center text-[11px] font-mono">
          ICAO 9303
        </div>
      </div>

      {/* Frame Bottom: Monospace MRZ Preview */}
      <div className="z-10 bg-sb/70 backdrop-blur-sm border border-ln rounded-[8px] px-2.5 py-1.5 flex flex-col gap-0.5">
        <div className="text-[9px] font-mono text-t3 uppercase tracking-wider mb-0.5">
          {copy.domain.scanFrame.mrzPreview}
        </div>
        <p className="font-mono text-[10px] sm:text-[11px] font-bold text-tx tracking-[0.14em] leading-tight overflow-hidden text-ellipsis whitespace-nowrap tabular-nums">
          {mrzLines[0]}
        </p>
        <p className="font-mono text-[10px] sm:text-[11px] font-bold text-tx tracking-[0.14em] leading-tight overflow-hidden text-ellipsis whitespace-nowrap tabular-nums">
          {mrzLines[1]}
        </p>
      </div>
    </div>
  );
};
