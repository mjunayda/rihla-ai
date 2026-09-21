import React from 'react';
import { Paperclip, ArrowUp, Mic } from 'lucide-react';

export interface ChatBarProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSend?: () => void;
  onAttach?: () => void;
  listening?: boolean;
  onToggleListening?: () => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export const ChatBar: React.FC<ChatBarProps> = ({
  value = '',
  onChange,
  onSend,
  onAttach,
  listening = false,
  onToggleListening,
  placeholder = 'Ask Rihla anything or paste itinerary...',
  disabled = false,
  className = '',
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim()) {
        onSend?.();
      }
    }
  };

  return (
    <div
      className={`relative flex items-center gap-1.5 p-1.5 bg-sf border border-ln rounded-[26px] transition-shadow duration-150 focus-within:border-ia focus-within:ring-2 focus-within:ring-ia/20 ${className}`}
    >
      {/* Attach icon button */}
      <button
        type="button"
        disabled={disabled}
        onClick={onAttach}
        aria-label="Attach file or itinerary"
        className="flex items-center justify-center min-w-[34px] min-h-[34px] rounded-full text-t3 hover:text-tx hover:bg-sb active:scale-95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
      >
        <Paperclip className="w-4 h-4" />
      </button>

      {/* Pill input */}
      <input
        type="text"
        disabled={disabled}
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label="Chat input"
        className="flex-1 bg-transparent px-2 text-[14.5px] text-tx placeholder:text-t3 outline-none border-none min-w-0 disabled:text-t3"
      />

      {/* 34px gradient send/waveform button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (listening) {
            onToggleListening?.();
          } else if (value.trim()) {
            onSend?.();
          } else {
            onToggleListening?.();
          }
        }}
        aria-label={listening ? 'Listening (tap to stop)' : value.trim() ? 'Send message' : 'Voice mode'}
        className="relative flex items-center justify-center w-[34px] h-[34px] rounded-full bg-grad shadow-brand text-white flex-shrink-0 cursor-pointer select-none transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {listening ? (
          /* Animated waveform bars */
          <div className="flex items-center justify-center gap-0.5 h-4 w-4" aria-hidden="true">
            <span className="w-0.5 h-3 bg-white rounded-full animate-waveform-1" />
            <span className="w-0.5 h-4 bg-white rounded-full animate-waveform-2" />
            <span className="w-0.5 h-2 bg-white rounded-full animate-waveform-3" />
            <span className="w-0.5 h-3.5 bg-white rounded-full animate-waveform-4" />
          </div>
        ) : value.trim() ? (
          <ArrowUp className="w-4 h-4 text-white stroke-[2.5]" />
        ) : (
          <Mic className="w-4 h-4 text-white" />
        )}
      </button>
    </div>
  );
};
