import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, RotateCcw, Compass, ArrowRight, Mic, PlaneTakeoff } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { ChatBubble } from '@/components/ui/ChatBubble';
import { ChatBar } from '@/components/ui/ChatBar';
import { ThinkingDots } from '@/components/ui/ThinkingDots';
import { Pill } from '@/components/ui/Pill';
import { FlightCard } from '@/components/domain/FlightCard';
import { useBookingStore } from '@/store/bookingStore';
import { useAgentEngine } from './useAgentEngine';
import { VoiceModeOverlay } from './VoiceModeOverlay';
import { copy } from '@/copy';

export const RihlaScreen: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const {
    state,
    messages,
    isThinking,
    isSearching,
    isVoiceOpen,
    setIsVoiceOpen,
    presentedFlights,
    visibleFlightCount,
    selectedFlightId,
    resetBooking,
  } = useBookingStore();

  const { handleSendMessage, handleSelectFlight } = useAgentEngine();

  // Auto-scroll on new messages, streaming updates, and flight cards
  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    scrollToBottom('smooth');
  }, [messages, isThinking, isSearching, visibleFlightCount, selectedFlightId]);

  // Initial scroll on mount (e.g. restoring state from localStorage)
  useEffect(() => {
    scrollToBottom('auto');
  }, []);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const text = inputValue;
    setInputValue('');
    handleSendMessage(text);
  };

  const getStatePillVariant = (currentState: string) => {
    switch (currentState) {
      case 'searching':
      case 'repricing':
      case 'issuing':
        return 'ai';
      case 'options_presented':
        return 'brand';
      case 'selected':
      case 'confirmed':
        return 'success';
      case 'failed':
        return 'error';
      default:
        return 'neutral';
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 bg-bg text-tx relative">
      {/* Top App Bar with State Machine indicator and Reset */}
      <AppBar
        title={copy.screens.rihla.title}
        subtitle={copy.screens.rihla.subtitle}
        showBack={false}
        actions={
          <div className="flex items-center gap-2">
            {/* Active state pill */}
            <Pill
              variant={getStatePillVariant(state)}
              className="text-[9.5px] px-2 py-0.5 uppercase tracking-wider font-bold"
            >
              {state.replace('_', ' ')}
            </Pill>

            {/* Reset button */}
            <button
              type="button"
              onClick={resetBooking}
              aria-label={copy.screens.rihla.resetAria}
              title={copy.screens.rihla.resetAria}
              className="flex items-center justify-center w-8 h-8 rounded-full bg-sb border border-ln text-t3 hover:text-tx hover:bg-ln/50 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        }
      />

      {/* Scrollable Message List */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 min-h-0 select-text"
      >
        {/* Empty State / Welcome Starter */}
        {messages.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center py-6 text-center">
            {/* AI Sparkle Icon Badge */}
            <div className="w-14 h-14 rounded-[20px] bg-grad flex items-center justify-center text-white shadow-brand mb-4">
              <Sparkles className="w-7 h-7" />
            </div>

            <h2 className="text-[20px] font-extrabold text-tx tracking-tight mb-2">
              {copy.screens.rihla.emptyHeading}
            </h2>
            <p className="text-[14px] text-t2 max-w-[280px] leading-relaxed mb-6">
              {copy.screens.rihla.emptyBody}
            </p>

            {/* Quick-Prompt Recommendation Cards */}
            <div className="w-full flex flex-col gap-2.5 max-w-[340px]">
              {/* Primary Demo Query Chip */}
              <button
                type="button"
                onClick={() => handleSendMessage(copy.screens.rihla.demoPromptQuery)}
                className="w-full p-3.5 rounded-[16px] bg-sf border border-ia/40 hover:border-ia shadow-sm flex items-center justify-between text-start group cursor-pointer transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-[10px] bg-ia/10 flex items-center justify-center text-ia flex-shrink-0">
                    <PlaneTakeoff className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13.5px] font-bold text-tx">
                        Karachi → Jeddah (2 adults)
                      </span>
                      <Pill variant="brand" className="text-[9px] px-1 py-0">
                        DEMO
                      </Pill>
                    </div>
                    <p className="text-[11.5px] text-t3 line-clamp-1 mt-0.5">
                      “{copy.screens.rihla.demoPromptQuery}”
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-ia opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </button>

              {/* Voice mode trigger button */}
              <button
                type="button"
                onClick={() => setIsVoiceOpen(true)}
                className="w-full p-3 rounded-[16px] bg-sb border border-ln hover:border-ls flex items-center justify-between text-start cursor-pointer transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-[8px] bg-aiq/15 flex items-center justify-center text-aiq flex-shrink-0">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[13px] font-semibold text-tx">
                      Try Voice Search
                    </span>
                    <p className="text-[11px] text-t3">Tap to activate VoiceOrb listening</p>
                  </div>
                </div>
                <Compass className="w-4 h-4 text-t3" />
              </button>
            </div>
          </div>
        )}

        {/* Render Chat Messages */}
        {messages.map((m) => (
          <React.Fragment key={m.id}>
            <ChatBubble
              role={m.role}
              content={
                <div>
                  <p>{m.content}</p>
                  {m.isStreaming && (
                    <span className="inline-block w-1.5 h-3.5 ms-1 bg-ia animate-pulse align-middle" />
                  )}
                </div>
              }
              timestamp={m.timestamp}
            />
          </React.Fragment>
        ))}

        {/* AI Agent Thinking Dots */}
        {isThinking && (
          <div className="flex flex-col items-start me-auto max-w-[82%]">
            <ThinkingDots size="md" />
          </div>
        )}

        {/* Searching Status Indicator */}
        {isSearching && (
          <div className="flex flex-col items-start me-auto max-w-[88%] bg-sb border border-ln rounded-[18px] rounded-es-[6px] p-3 text-[13px] text-tx gap-2">
            <div className="flex items-center gap-2 font-medium text-aiq">
              <span className="w-2 h-2 rounded-full bg-aiq animate-pulse" />
              <span>{copy.screens.rihla.searchingStatus}</span>
            </div>
            {/* Indeterminate linear shimmer progress */}
            <div className="w-full h-1 bg-ln rounded-full overflow-hidden">
              <div className="w-1/2 h-full bg-grad animate-pulse rounded-full" />
            </div>
          </div>
        )}

        {/* Flight Cards Streamed In (options_presented or selected) */}
        {presentedFlights.length > 0 && visibleFlightCount > 0 && (
          <div className="flex flex-col gap-3 my-1">
            {presentedFlights.slice(0, visibleFlightCount).map((flight) => (
              <FlightCard
                key={flight.id}
                flight={flight}
                selected={selectedFlightId === flight.id}
                onSelect={() => handleSelectFlight(flight.id)}
                className="transition-all duration-300"
              />
            ))}
          </div>
        )}

        {/* Scroll anchor */}
        <div ref={messagesEndRef} className="h-1" aria-hidden="true" />
      </div>

      {/* Docked Chat Bar at Bottom */}
      <footer className="p-3 bg-sf border-t border-ln flex-shrink-0">
        <ChatBar
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onSend={handleSend}
          onToggleListening={() => setIsVoiceOpen(true)}
          placeholder={copy.screens.rihla.chatBarPlaceholder}
        />
      </footer>

      {/* Full-Screen Voice Mode Overlay */}
      <VoiceModeOverlay
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onSendQuery={(query) => {
          handleSendMessage(query);
        }}
      />
    </div>
  );
};
