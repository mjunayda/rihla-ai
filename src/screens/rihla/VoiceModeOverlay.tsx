import React, { useState, useEffect, useRef } from 'react';
import { X, Sparkles } from 'lucide-react';
import { VoiceOrb } from '@/components/domain/VoiceOrb';
import { ChatBar } from '@/components/ui/ChatBar';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/copy';

export interface VoiceModeOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSendQuery: (query: string) => void;
}

export const VoiceModeOverlay: React.FC<VoiceModeOverlayProps> = ({
  isOpen,
  onClose,
  onSendQuery,
}) => {
  const fullDemoQuery = copy.screens.rihla.demoPromptQuery;
  const [typedTranscript, setTypedTranscript] = useState('');
  const [isDoneTyping, setIsDoneTyping] = useState(false);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setTypedTranscript('');
      setIsDoneTyping(false);
      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current);
      }
      return;
    }

    // Reset and start typewriter simulation of the demo query
    setTypedTranscript('');
    setIsDoneTyping(false);
    let index = 0;

    const startTyping = () => {
      typingTimerRef.current = window.setInterval(() => {
        if (index < fullDemoQuery.length) {
          setTypedTranscript(fullDemoQuery.slice(0, index + 1));
          index += 1;
        } else {
          setIsDoneTyping(true);
          if (typingTimerRef.current) {
            clearInterval(typingTimerRef.current);
          }
        }
      }, 35);
    };

    // Small delay (400ms) before transcription begins simulating real VAD/speech recognition
    const initialDelay = window.setTimeout(startTyping, 400);

    return () => {
      clearTimeout(initialDelay);
      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current);
      }
    };
  }, [isOpen, fullDemoQuery]);

  if (!isOpen) return null;

  const handleOrbClick = () => {
    // Tapping the orb sends the query into the chat
    const queryToSend = typedTranscript.trim() || fullDemoQuery;
    onClose();
    onSendQuery(queryToSend);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.screens.rihla.voice.title}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-bg/95 backdrop-blur-md transition-opacity duration-200"
    >
      {/* Top Bar: Close button + Voice status badge */}
      <header className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-ln/50">
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.screens.rihla.voice.closeAria}
          className="flex items-center justify-center min-w-[36px] min-h-[36px] rounded-full bg-sb border border-ln text-tx hover:text-ia transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
        >
          <X className="w-5 h-5" />
        </button>

        <Pill variant="ai" className="px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
          <Sparkles className="w-3 h-3 me-1.5" />
          {copy.screens.rihla.voice.title}
        </Pill>

        {/* 36px placeholder for symmetry */}
        <div className="w-[36px] h-[36px]" aria-hidden="true" />
      </header>

      {/* Center content: VoiceOrb + Transcript Box */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6 gap-8">
        {/* 120px VoiceOrb with cyan pulse rings */}
        <div className="flex flex-col items-center">
          <VoiceOrb
            isListening={true}
            onClick={handleOrbClick}
            statusLabel={copy.screens.rihla.voice.listening}
          />
        </div>

        {/* Live transcript container */}
        <div className="w-full max-w-[340px] bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-2 shadow-sm transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-aiq flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-aiq animate-pulse" />
              {copy.screens.rihla.voice.transcribing}
            </span>
            <span className="text-[11px] text-t3 font-mono">EN · Pakistan</span>
          </div>

          {/* Transcript text with cursor */}
          <div className="min-h-[48px] flex items-center">
            <p className="text-[15px] font-medium text-tx leading-snug select-text">
              {typedTranscript ? (
                <>
                  “{typedTranscript}”
                  {!isDoneTyping && (
                    <span className="inline-block w-1.5 h-4 ms-0.5 bg-aiq animate-pulse align-middle" />
                  )}
                </>
              ) : (
                <span className="text-t3 italic">{copy.screens.rihla.voice.listening}</span>
              )}
            </p>
          </div>

          {/* Prompt hint */}
          <div className="pt-2 border-t border-ln flex items-center justify-between text-[11.5px] text-t2 font-medium">
            <span>{copy.screens.rihla.voice.tapToSend}</span>
            <button
              type="button"
              onClick={handleOrbClick}
              className="text-ia font-bold hover:underline cursor-pointer"
            >
              Send now →
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar: safe-area aware waveform ChatBar */}
      <footer className="px-4 pt-2 pb-[calc(env(safe-area-inset-bottom,16px)+16px)] border-t border-ln/50 bg-sf/60 backdrop-blur-xs">
        <ChatBar
          listening={true}
          value={typedTranscript}
          onToggleListening={handleOrbClick}
          onSend={handleOrbClick}
          placeholder={copy.screens.rihla.voice.listening}
        />
      </footer>
    </div>
  );
};
