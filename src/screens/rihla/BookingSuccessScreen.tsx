import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Wallet,
  Share2,
  ArrowRight,
  Plane,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { Toast } from '@/components/ui/Toast';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export interface BookingSuccessScreenProps {
  onViewTrip?: () => void;
}

export const BookingSuccessScreen: React.FC<BookingSuccessScreenProps> = ({ onViewTrip }) => {
  const navigate = useNavigate();
  const {
    pnr,
    eTickets,
    passengersData,
    selectedFlight,
  } = useBookingStore();

  const [copiedPnr, setCopiedPnr] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastDesc, setToastDesc] = useState<string | undefined>(undefined);

  const c = copy.screens.rihla.success;

  const handleCopyPnr = () => {
    navigator.clipboard.writeText(pnr);
    setCopiedPnr(true);
    setToastMessage(c.pnrCopied);
    setToastDesc(`PNR: ${pnr}`);
    setTimeout(() => setCopiedPnr(false), 2000);
  };

  const handleAddToWallet = () => {
    setToastMessage(c.walletToast);
    setToastDesc(`PNR: ${pnr} · 2 Passes Saved`);
  };

  const handleShare = () => {
    setToastMessage(c.shareToast);
    setToastDesc(`https://rihla.ai/trips/${pnr}`);
  };

  const handleViewTrip = () => {
    if (onViewTrip) {
      onViewTrip();
    } else {
      navigate('/profile');
    }
  };

  const airlineName = selectedFlight?.airline.name || 'Emirates';
  const flightCode = selectedFlight?.outbound.flightNumber || 'EK-603';
  const origin = selectedFlight?.outbound.departureAirport || 'KHI';
  const destination = selectedFlight?.outbound.arrivalAirport || 'JED';
  const depTime = selectedFlight?.outbound.departureTime || '09:45';
  const arrTime = selectedFlight?.outbound.arrivalTime || '12:15';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      className="fixed inset-0 z-50 bg-bg overflow-y-auto p-4 flex flex-col justify-between animate-modal-pop"
    >
      <div className="max-w-[400px] w-full mx-auto flex flex-col gap-5 pt-4 pb-6">
        {/* Big Checkmark Hero */}
        <div className="flex flex-col items-center text-center gap-3 pt-2">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-ok-bg border-2 border-ok flex items-center justify-center text-ok shadow-lg">
              <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
            </div>
            <div className="absolute -bottom-1 -end-1 w-7 h-7 rounded-full bg-grad flex items-center justify-center text-white shadow-brand">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-[24px] font-extrabold text-tx tracking-tight">
              {c.title}
            </h1>
            <p className="text-[13px] text-t2 max-w-[280px]">
              {c.subtitle}
            </p>
          </div>
        </div>

        {/* PNR Booking Reference Card */}
        <div className="w-full bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] uppercase font-bold text-t3 tracking-wider">
              {c.pnrLabel}
            </span>
            <Pill variant="success" className="text-[10px] font-bold">
              CONFIRMED ✓
            </Pill>
          </div>

          <div className="flex items-center justify-between p-3 rounded-[14px] bg-sb border border-ln">
            <span className="font-mono text-[24px] font-extrabold text-tx tracking-wider tabular-nums">
              {pnr}
            </span>
            <button
              type="button"
              onClick={handleCopyPnr}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-sf border border-ln text-tx hover:border-ia text-[12px] font-semibold transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5 text-t3" />
              <span>{copiedPnr ? 'Copied!' : c.copyPnr}</span>
            </button>
          </div>

          {/* E-Ticket Numbers Per Passenger (Mono) per Requirement 4 */}
          <div className="flex flex-col gap-2 pt-1">
            <span className="text-[11px] font-bold text-t3 uppercase tracking-wider">
              {c.eTicketsHeader}
            </span>

            {eTickets && eTickets.length > 0 ? (
              eTickets.map((ticket, idx) => (
                <div
                  key={ticket.ticketNumber}
                  className="flex items-center justify-between p-2.5 rounded-[12px] bg-sb/70 border border-ln/80"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-sf border border-ln flex items-center justify-center font-mono text-[10px] font-bold text-t2">
                      {idx + 1}
                    </span>
                    <span className="text-[12.5px] font-bold text-tx uppercase truncate max-w-[150px]">
                      {ticket.passengerName}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] font-extrabold text-ia tabular-nums">
                    {ticket.ticketNumber}
                  </span>
                </div>
              ))
            ) : (
              passengersData.map((pax, idx) => {
                const name = `${pax.givenNames || (idx === 0 ? 'MUHAMMAD JUNAID' : 'ZARA')} ${pax.surname || (idx === 0 ? 'ASGHAR' : 'KHAN')}`.toUpperCase();
                const ticketNum = `ETK-217-948271049${idx + 2}`;
                return (
                  <div
                    key={pax.id}
                    className="flex items-center justify-between p-2.5 rounded-[12px] bg-sb/70 border border-ln/80"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-sf border border-ln flex items-center justify-center font-mono text-[10px] font-bold text-t2">
                        {idx + 1}
                      </span>
                      <span className="text-[12.5px] font-bold text-tx uppercase truncate max-w-[150px]">
                        {name}
                      </span>
                    </div>
                    <span className="font-mono text-[12px] font-extrabold text-ia tabular-nums">
                      {ticketNum}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Flight Snapshot Card */}
        <div className="w-full bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-[10px] bg-grad-2 text-white flex items-center justify-center font-bold text-[12px]">
                EK
              </div>
              <div>
                <span className="text-[13.5px] font-bold text-tx block leading-tight">
                  {airlineName} · {flightCode}
                </span>
                <span className="text-[11px] text-t3">Round trip · 2 Adults · Economy</span>
              </div>
            </div>
            <Pill variant="neutral" className="text-[10.5px]">
              12–19 Oct
            </Pill>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-ln">
            <div className="flex flex-col">
              <span className="font-mono text-[16px] font-extrabold text-tx tabular-nums">{depTime}</span>
              <span className="font-mono text-[11.5px] font-semibold text-t3">{origin}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-mono text-t3">Non-stop</span>
              <div className="w-20 h-px bg-ln relative flex items-center justify-center">
                <Plane className="w-3 h-3 text-ia" />
              </div>
            </div>
            <div className="flex flex-col text-end">
              <span className="font-mono text-[16px] font-extrabold text-tx tabular-nums">{arrTime}</span>
              <span className="font-mono text-[11.5px] font-semibold text-t3">{destination}</span>
            </div>
          </div>
        </div>

        {/* Add-to-wallet + Share buttons (toast no-ops per requirement 4) */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            size="md"
            onClick={handleAddToWallet}
            className="w-full flex items-center justify-center gap-2 text-tx"
          >
            <Wallet className="w-4 h-4 text-ia" />
            <span>{c.addToWallet}</span>
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={handleShare}
            className="w-full flex items-center justify-center gap-2 text-tx"
          >
            <Share2 className="w-4 h-4 text-ia" />
            <span>{c.shareItinerary}</span>
          </Button>
        </div>

        {/* Primary "View trip" CTA */}
        <div className="pt-2">
          <Button
            variant="primary"
            size="lg"
            onClick={handleViewTrip}
            className="w-full flex items-center justify-center gap-2 shadow-brand"
          >
            <span>{c.viewTripCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Button>

          <p className="text-center text-[11px] text-t3 font-medium mt-2">
            {c.tripCreatedNotice}
          </p>
        </div>
      </div>

      {/* Toast feedback for wallet & share no-ops */}
      <Toast
        isOpen={!!toastMessage}
        message={toastMessage || ''}
        description={toastDesc}
        variant="success"
        onClose={() => setToastMessage(null)}
        durationMs={2500}
      />
    </div>
  );
};
