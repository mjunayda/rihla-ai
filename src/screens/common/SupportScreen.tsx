import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ChevronDown,
  MessageCircle,
  Phone,
  Mail,
  Send,
  Sparkles,
  LifeBuoy,
  RotateCcw,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { FilterChip } from '@/components/ui/FilterChip';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';
import { Pill } from '@/components/ui/Pill';
import { FaqItem } from '@/types';
import { copy } from '@/copy';

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-payment-failed',
    category: 'payment',
    question: copy.support.faqs.paymentFailed.question,
    answer: copy.support.faqs.paymentFailed.answer,
    tags: ['payment', 'failed', 'declined', 'card', 'jazzcash', 'easypaisa', 'checkout', 'hold'],
  },
  {
    id: 'faq-name-correction',
    category: 'booking',
    question: copy.support.faqs.nameCorrection.question,
    answer: copy.support.faqs.nameCorrection.answer,
    tags: ['name', 'correction', 'spelling', 'passport', 'passenger', 'typo', 'iata', 'change'],
  },
  {
    id: 'faq-refunds',
    category: 'payment',
    question: copy.support.faqs.refunds.question,
    answer: copy.support.faqs.refunds.answer,
    tags: ['refund', 'refunds', 'cancellation', 'guarantee', 'cancel', 'policy', 'return', 'fee'],
  },
  {
    id: 'faq-verified-badge',
    category: 'kyc',
    question: copy.support.faqs.verifiedBadge.question,
    answer: copy.support.faqs.verifiedBadge.answer,
    tags: ['verified', 'badge', 'kyc', 'cnic', 'passport', 'liveness', 'trust', 'verification'],
  },
  {
    id: 'faq-connected-safety',
    category: 'safety',
    question: copy.support.faqs.connectedSafety.question,
    answer: copy.support.faqs.connectedSafety.answer,
    tags: ['safety', 'connected travel', 'sos', 'location', 'emergency', 'companions', 'host', 'safe'],
  },
  {
    id: 'faq-contact',
    category: 'contact',
    question: copy.support.faqs.contact.question,
    answer: copy.support.faqs.contact.answer,
    tags: ['contact', 'support', 'phone', 'email', 'helpline', 'agent', 'hotline', 'concierge'],
  },
];

interface ChatMsg {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  time: string;
}

export const SupportScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-payment-failed');

  // Support Chat Modal state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    {
      id: 'msg-init',
      sender: 'agent',
      text: copy.support.initialAgentMessage,
      time: 'Just now',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Filter FAQ items
  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesQ = item.question.toLowerCase().includes(q);
        const matchesA = item.answer.toLowerCase().includes(q);
        const matchesTags = item.tags.some((t) => t.includes(q));
        if (!matchesQ && !matchesA && !matchesTags) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, searchQuery]);

  const toggleAccordion = (id: string) => {
    setExpandedFaqId((prev) => (prev === id ? null : id));
  };

  const handleSendChat = (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg: ChatMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend.trim(),
      time: 'Just now',
    };

    setChatMessages((prev) => [...prev, userMsg]);
    if (!customText) setChatInput('');

    // Simulated concierge reply after 500ms
    setTimeout(() => {
      let reply = "Thank you for reaching out. Our concierge dispatch has received your inquiry and is reviewing your active profile and bookings. We will respond with full resolution in under 2 minutes.";
      const lower = textToSend.toLowerCase();
      if (lower.includes('payment') || lower.includes('failed')) {
        reply = "Regarding your payment: if a transaction failed at checkout, your bank authorization hold is guaranteed to be released within 24 hours with zero deduction.";
      } else if (lower.includes('name') || lower.includes('spelling')) {
        reply = "For name corrections: names are transmitted in monospace uppercase to airline systems. Please provide the correct spelling and your PNR, and we will update your itinerary.";
      } else if (lower.includes('refund')) {
        reply = "Rihla provides an automated refund guarantee. In case of issuance interruption, all funds remain held safely and are refunded automatically.";
      }

      const agentMsg: ChatMsg = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: reply,
        time: 'Just now',
      };
      setChatMessages((prev) => [...prev, agentMsg]);
    }, 500);
  };

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen pb-12">
      <AppBar
        title={copy.support.title}
        subtitle={copy.support.subtitle}
        showBack={true}
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {/* Search Input Bar */}
        <div className="relative w-full">
          <div className="absolute inset-y-0 start-3.5 flex items-center pointer-events-none text-t3">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={copy.support.searchPlaceholder}
            className="w-full h-12 ps-10 pe-10 bg-sf border border-ln rounded-[14px] text-[14px] text-tx placeholder:text-t3 focus:outline-none focus:border-ia focus:ring-2 focus:ring-ia/20 transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 end-3 flex items-center text-t3 hover:text-tx cursor-pointer"
              aria-label={copy.support.clearSearch}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mt-2">
          <FilterChip
            selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
          >
            {copy.support.categories.all}
          </FilterChip>
          <FilterChip
            selected={selectedCategory === 'payment'}
            onClick={() => setSelectedCategory('payment')}
          >
            {copy.support.categories.payment}
          </FilterChip>
          <FilterChip
            selected={selectedCategory === 'booking'}
            onClick={() => setSelectedCategory('booking')}
          >
            {copy.support.categories.booking}
          </FilterChip>
          <FilterChip
            selected={selectedCategory === 'kyc'}
            onClick={() => setSelectedCategory('kyc')}
          >
            {copy.support.categories.kyc}
          </FilterChip>
          <FilterChip
            selected={selectedCategory === 'safety'}
            onClick={() => setSelectedCategory('safety')}
          >
            {copy.support.categories.safety}
          </FilterChip>
        </div>

        {/* FAQ Section */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
              {copy.support.faqSectionTitle}
            </span>
            <span className="text-[11.5px] font-mono text-ia font-bold">
              {filteredFaqs.length} {filteredFaqs.length === 1 ? 'Article' : 'Articles'}
            </span>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="py-8 bg-sf border border-ln rounded-[18px]">
              <EmptyState
                icon={<LifeBuoy className="w-8 h-8 text-ia" />}
                heading={copy.support.noResultsTitle}
                body={copy.support.noResultsBody}
                cta={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5 me-1.5" />
                    {copy.support.clearSearch}
                  </Button>
                }
              />
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {filteredFaqs.map((faq) => {
                const isExpanded = expandedFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-[18px] border transition-all ${
                      isExpanded
                        ? 'bg-sf border-ia/40 shadow-xs ring-1 ring-ia/10'
                        : 'bg-sf border-ln hover:border-ln/80'
                    }`}
                  >
                    {/* Header Question */}
                    <button
                      type="button"
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full flex items-center justify-between gap-3 p-4 text-start cursor-pointer"
                    >
                      <span className="text-[14.5px] font-bold text-tx leading-snug flex-1">
                        {faq.question}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-full bg-sb flex items-center justify-center text-t2 flex-shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-ia' : ''
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {/* Expandable Answer */}
                    {isExpanded && (
                      <div className="px-4 pb-4 pt-1 border-t border-ln text-start animate-fade-in">
                        <p className="text-[13px] text-t2 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Direct Support Chat Card */}
        <section className="flex flex-col gap-3 pt-2">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.support.chatSectionTitle}
          </span>
          <div className="p-4 rounded-[20px] bg-gradient-to-br from-sb via-sf to-sf border border-ia/30 shadow-sm flex flex-col gap-3.5">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-[14px] bg-gradient-to-tr from-ia to-aiq flex items-center justify-center text-white shadow-brand">
                <MessageCircle className="w-6 h-6" />
                <span className="absolute top-0 end-0 w-3 h-3 rounded-full bg-ok ring-2 ring-sf" />
              </div>
              <div className="flex flex-col">
                <span className="text-[15px] font-extrabold text-tx leading-tight">
                  {copy.support.chatCardTitle}
                </span>
                <span className="text-[12px] text-t3 leading-tight mt-0.5">
                  {copy.support.chatCardSubtitle}
                </span>
              </div>
            </div>

            <Button
              variant="primary"
              size="md"
              onClick={() => setIsChatOpen(true)}
              className="w-full flex items-center justify-center gap-2 shadow-brand"
            >
              <Sparkles className="w-4 h-4" />
              <span>{copy.support.startChatBtn}</span>
            </Button>
          </div>
        </section>

        {/* Official Channels Footer */}
        <section className="flex flex-col gap-3 pt-1">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.support.contactDetailsTitle}
          </span>
          <div className="grid grid-cols-1 gap-2.5">
            <a
              href={`mailto:${copy.support.emailValue}`}
              className="flex items-center gap-3 p-3.5 rounded-[16px] bg-sf border border-ln hover:border-ia transition-colors text-tx"
            >
              <div className="w-9 h-9 rounded-[10px] bg-sb flex items-center justify-center text-ia">
                <Mail className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-t3 font-medium uppercase tracking-wider">
                  {copy.support.emailLabel}
                </span>
                <span className="text-[13px] font-mono font-bold text-tx">
                  {copy.support.emailValue}
                </span>
              </div>
            </a>

            <a
              href={`tel:${copy.support.phoneValue}`}
              className="flex items-center gap-3 p-3.5 rounded-[16px] bg-sf border border-ln hover:border-ia transition-colors text-tx"
            >
              <div className="w-9 h-9 rounded-[10px] bg-sb flex items-center justify-center text-ok">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-t3 font-medium uppercase tracking-wider">
                  {copy.support.phoneLabel}
                </span>
                <span className="text-[13px] font-mono font-bold text-tx">
                  {copy.support.phoneValue}
                </span>
              </div>
            </a>
          </div>
        </section>
      </div>

      {/* Support Chat Modal Dialog */}
      <Modal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        title={copy.support.chatModalTitle}
        className="max-w-[360px] p-0 overflow-hidden"
      >
        <div className="flex flex-col h-[460px] bg-bg">
          {/* Header Subtitle */}
          <div className="px-4 py-2 bg-sf border-b border-ln flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ok animate-pulse" />
              <span className="text-[11px] font-bold text-ok">
                {copy.support.statusOnline}
              </span>
            </div>
            <Pill variant="brand" className="text-[9.5px]">
              24/7 DISPATCH
            </Pill>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-3 overflow-y-auto flex flex-col gap-3">
            {chatMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[84%] p-3 rounded-[16px] text-[13px] leading-relaxed ${
                      isUser
                        ? 'bg-ia text-white rounded-br-[4px]'
                        : 'bg-sf border border-ln text-tx rounded-bl-[4px] shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-t3 mt-1 px-1 font-mono">
                    {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Quick Action Suggestion Chips */}
          <div className="px-3 py-1.5 bg-sf/60 border-t border-ln flex items-center gap-1.5 overflow-x-auto">
            {copy.support.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSendChat(prompt)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-sb border border-ln text-[11px] font-bold text-t2 hover:text-ia hover:border-ia cursor-pointer transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Bar Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat();
            }}
            className="p-2.5 bg-sf border-t border-ln flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={copy.support.chatInputPlaceholder}
              className="flex-1 h-10 px-3 bg-sb border border-ln rounded-[12px] text-[13px] text-tx placeholder:text-t3 focus:outline-none focus:border-ia"
            />
            <button
              type="submit"
              disabled={!chatInput.trim()}
              aria-label={copy.support.sendAria}
              className={`w-10 h-10 rounded-[12px] flex items-center justify-center transition-colors ${
                chatInput.trim()
                  ? 'bg-ia text-white shadow-brand cursor-pointer'
                  : 'bg-sb text-t3 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </Modal>
    </div>
  );
};
