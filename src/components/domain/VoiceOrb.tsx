import React from 'react';
import { Mic, MicOff } from 'lucide-react';
import { copy } from '@/copy';

export interface VoiceOrbProps {
  isListening?: boolean;
  onClick?: () => void;
  statusLabel?: string;
  className?: string;
  id?: string;
}

export const VoiceOrb: React.FC<VoiceOrbProps> = ({
  isListening = true,
  onClick,
  statusLabel,
  className = '',
  id,
}) => {
  return (
    <div className={`flex flex-col items-center justify-center gap-4 select-none ${className}`}>
      {/* 120px Orb Wrapper with relative positioning for expanding pulse rings */}
      <div className="relative w-[120px] h-[120px] flex items-center justify-center">
        {/* 2 expanding cyan pulse rings */}
        {isListening && (
          <>
            <div
              className="absolute inset-0 rounded-full border-[2px] border-aiq pointer-events-none animate-voice-ring-1"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 rounded-full border-[2px] border-aiq pointer-events-none animate-voice-ring-2"
              aria-hidden="true"
            />
          </>
        )}

        {/* 120px Gradient Orb with 60px brand glow */}
        <button
          id={id}
          type="button"
          onClick={onClick}
          className="relative w-[120px] h-[120px] rounded-full bg-grad flex items-center justify-center text-white transition-transform active:scale-95 focus:outline-none focus:ring-4 focus:ring-aiq/30 shadow-[0_0_60px_rgba(136,59,249,0.55)] cursor-pointer"
          aria-label={isListening ? copy.domain.voiceOrb.listening : copy.domain.voiceOrb.tapPrompt}
          aria-pressed={isListening}
        >
          {/* Inner specular highlight / glass sheen */}
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 via-transparent to-white/30 pointer-events-none"
            aria-hidden="true"
          />

          {/* Center Microphone icon with subtle bounce */}
          {isListening ? (
            <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white/15 backdrop-blur-xs">
              <Mic className="w-6 h-6 text-white drop-shadow-md" />
            </div>
          ) : (
            <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-black/20">
              <MicOff className="w-6 h-6 text-white/80" />
            </div>
          )}
        </button>
      </div>

      {/* Sub-label */}
      <div className="text-center">
        <p className="text-[13px] font-bold text-tx tracking-tight">
          {statusLabel ?? (isListening ? copy.domain.voiceOrb.listening : copy.domain.voiceOrb.tapPrompt)}
        </p>
        <p className="text-[11px] text-t3 font-medium">
          {isListening ? copy.domain.voiceOrb.activeStatus : copy.domain.voiceOrb.idleStatus}
        </p>
      </div>
    </div>
  );
};
