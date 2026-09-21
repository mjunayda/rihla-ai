import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  RotateCcw,
  Headphones,
  Phone,
  MessageCircle,
  Clock,
  CheckCircle2,
  LifeBuoy,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { Modal } from '@/components/ui/Modal';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export interface BookingFailureScreenProps {
  onTryAgain?: () => void;
  onContactSupport?: () => void;
}

export const BookingFailureScreen: React.FC<BookingFailureScreenProps> = ({
  onTryAgain,
  onContactSupport,
}) => {
  const navigate = useNavigate();
  const {
    pnr,
    selectedFlight,
    retryFromFailure,
  } = useBookingStore();

  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [supportRequested, setSupportRequested] = useState(false);

  const c = copy.screens.rihla.failure;
  const price = selectedFlight?.totalPricePKR || 164500;
  const formattedPrice = price.toLocaleString();

  const handleTryAgain = () => {
    if (onTryAgain) {
      onTryAgain();
    } else {
      retryFromFailure();
    }
  };

  const handleSupportClick = () => {
    if (onContactSupport) {
      onContactSupport();
    } else {
      setIsSupportModalOpen(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      className="fixed inset-0 z-50 bg-bg overflow-y-auto p-4 flex flex-col justify-between animate-modal-pop"
    >
      <div className="max-w-[400px] w-full mx-auto flex flex-col gap-5 pt-4 pb-6 my-auto">
        {/* Calm Icon Header */}
        <div className="flex flex-col items-center text-center gap-3 pt-2">
          <div className="w-18 h-18 rounded-full bg-sb border border-ls flex items-center justify-center text-t2 shadow-sm">
            <ShieldCheck className="w-10 h-10 text-t2 stroke-[2]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Pill variant="neutral" className="text-[10.5px] font-bold self-center">
              FUNDS HELD · NOT CHARGED
            </Pill>
            <h1 className="text-[22px] font-extrabold text-tx tracking-tight">
              {c.title}
            </h1>
          </div>
        </div>

        {/* Calm & Specific Guarantee Card per Requirement 5 */}
        <div className="w-full bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3 shadow-sm">
          {/* Specific user-facing message */}
          <div className="p-3.5 rounded-[14px] bg-sb border border-ln text-start">
            <p className="text-[14px] font-semibold text-tx leading-snug">
              We couldn't issue the ticket. Your Rs {formattedPrice} is held, not charged — it returns automatically within 24h.
            </p>
          </div>

          <p className="text-[12.5px] text-t2 leading-relaxed text-start">
            {c.explanation}
          </p>

          {/* Guarantee Badges */}
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-ln">
            <div className="flex items-center gap-2 p-2 rounded-[10px] bg-sb/60">
              <Clock className="w-4 h-4 text-ok flex-shrink-0" />
              <span className="text-[11.5px] font-semibold text-tx">
                Auto-Refund: 24h
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-[10px] bg-sb/60">
              <ShieldCheck className="w-4 h-4 text-ok flex-shrink-0" />
              <span className="text-[11.5px] font-semibold text-tx">
                Zero Deduction
              </span>
            </div>
          </div>
        </div>

        {/* Booking Reference Details */}
        <div className="w-full bg-sf border border-ln rounded-[18px] p-3.5 flex items-center justify-between text-[12px]">
          <div className="flex flex-col">
            <span className="text-[10.5px] uppercase font-bold text-t3">Booking Intent</span>
            <span className="font-mono font-bold text-tx">Emirates KHI → JED</span>
          </div>
          <div className="flex flex-col text-end">
            <span className="text-[10.5px] uppercase font-bold text-t3">Reference</span>
            <span className="font-mono font-bold text-t2">{pnr}</span>
          </div>
        </div>

        {/* Calm Action Buttons per Requirement 5 */}
        <div className="flex flex-col gap-2.5 pt-2">
          {/* Try Again CTA */}
          <Button
            variant="primary"
            size="lg"
            onClick={handleTryAgain}
            className="w-full flex items-center justify-center gap-2 shadow-brand"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{c.tryAgainCta}</span>
          </Button>

          {/* Contact Support CTA */}
          <Button
            variant="secondary"
            size="md"
            onClick={handleSupportClick}
            className="w-full flex items-center justify-center gap-2 text-tx"
          >
            <Headphones className="w-4 h-4 text-ia" />
            <span>{c.contactSupportCta}</span>
          </Button>
        </div>
      </div>

      {/* Calm Support Handoff Modal */}
      <Modal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
        title={c.supportModalTitle}
        className="max-w-[340px]"
      >
        <div className="flex flex-col gap-4 text-start">
          <p className="text-[12.5px] text-t2 leading-relaxed">
            {c.supportModalSubtitle}
          </p>

          <div className="flex flex-col gap-2">
            {/* WhatsApp Link */}
            <a
              href="#whatsapp"
              onClick={(e) => {
                e.preventDefault();
                setSupportRequested(true);
              }}
              className="flex items-center gap-3 p-3 rounded-[14px] bg-sb border border-ln hover:border-ok text-tx text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-ok/15 text-ok flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span>{c.supportWhatsApp}</span>
                <span className="text-[10.5px] text-t3 font-normal">Typical reply in &lt; 2 minutes</span>
              </div>
            </a>

            {/* Direct Phone */}
            <a
              href="#call"
              onClick={(e) => {
                e.preventDefault();
                setSupportRequested(true);
              }}
              className="flex items-center gap-3 p-3 rounded-[14px] bg-sb border border-ln hover:border-ia text-tx text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-ia/15 text-ia flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span>{c.supportPhone}</span>
                <span className="text-[10.5px] text-t3 font-normal">24/7 Toll-free assistance</span>
              </div>
            </a>
          </div>

          {supportRequested && (
            <div className="p-2.5 rounded-[10px] bg-ok/10 border border-ok/30 flex items-center gap-2 text-ok text-[11.5px] font-medium">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>A travel concierge has been alerted for PNR {pnr}.</span>
            </div>
          )}

          <div className="pt-2 flex flex-col gap-2">
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                setIsSupportModalOpen(false);
                navigate('/support');
              }}
              className="w-full flex items-center justify-center gap-1.5"
            >
              <LifeBuoy className="w-4 h-4 text-ia" />
              <span>Browse Help & Refund FAQs</span>
            </Button>
            <Button
              variant="neutral"
              size="md"
              onClick={() => setIsSupportModalOpen(false)}
              className="w-full text-t2"
            >
              {c.supportDismiss}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
