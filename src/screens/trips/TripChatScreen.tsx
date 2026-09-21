import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { ChatBubble } from '@/components/ui/ChatBubble';
import { ChatBar } from '@/components/ui/ChatBar';
import { Avatar } from '@/components/ui/Avatar';
import { copy } from '@/copy';
import { useTripsStore } from '@/store/useTripsStore';
import { ShieldCheck, Users, Info } from 'lucide-react';

export const TripChatScreen: React.FC = () => {
  const { tripId = 'TRIP-001' } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const { getTripById, chatMessages, sendChatMessage } = useTripsStore();

  const trip = getTripById(tripId);
  const messages = chatMessages[tripId] || [];

  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages.length]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    sendChatMessage(tripId, inputValue);
    setInputValue('');
  };

  const memberCount = (trip?.members.length || 0) + 1;

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen">
      <AppBar
        title={copy.screens.trips.chat.title}
        subtitle={trip ? `${trip.title.slice(0, 26)}…` : undefined}
        onBack={() => navigate(-1)}
        actions={
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sb border border-ln text-[11px] font-mono text-t2">
            <Users className="w-3.5 h-3.5 text-ia" />
            <span>{memberCount}</span>
          </div>
        }
      />

      {/* Safety encryption banner */}
      <div className="bg-sf/80 backdrop-blur-sm border-b border-ln px-4 py-2 flex items-center justify-center gap-1.5 text-[11px] text-t3 font-medium">
        <ShieldCheck className="w-3.5 h-3.5 text-ok" />
        <span>{copy.screens.trips.chat.safetyBadge}</span>
      </div>

      {/* Chat Messages Stream — STRICTLY NO BOOKING CARDS */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-t3 gap-2">
            <Info className="w-8 h-8 text-t3 opacity-40" />
            <p className="text-[13px]">{copy.screens.trips.chat.emptyChat}</p>
          </div>
        ) : (
          messages.map((msg) => {
            if (msg.isSystem) {
              return (
                <div key={msg.id} className="flex justify-center my-1">
                  <div className="px-3 py-1 rounded-full bg-sb border border-ln text-[11px] font-medium text-t3 max-w-[85%] text-center">
                    {msg.text}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex gap-2 max-w-[88%] ${
                  msg.isCurrentUser ? 'ms-auto flex-row-reverse' : 'me-auto'
                }`}
              >
                {!msg.isCurrentUser && (
                  <Avatar
                    initials={msg.senderInitials}
                    size="sm"
                    gradientVariant={msg.senderGradient}
                    className="mt-1 flex-shrink-0"
                  />
                )}

                <div className="flex flex-col gap-0.5">
                  {!msg.isCurrentUser && (
                    <span className="text-[11px] font-bold text-t2 px-1">
                      {msg.senderName}
                    </span>
                  )}
                  <ChatBubble
                    role={msg.isCurrentUser ? 'user' : 'agent'}
                    content={
                      <span className="text-[14px] leading-relaxed break-words">
                        {msg.text}
                      </span>
                    }
                    timestamp={msg.timestamp}
                  />
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Interactive ChatBar */}
      <div className="p-3 bg-sf border-t border-ln safe-area-pb">
        <ChatBar
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onSend={handleSend}
          placeholder={copy.screens.trips.chat.inputPlaceholder}
          listening={false}
          onAttach={() => {}}
        />
      </div>
    </div>
  );
};
