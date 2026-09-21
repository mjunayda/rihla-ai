import React from 'react';
import {
  Luggage,
  Briefcase,
  Droplets,
  Calendar,
  AlertCircle,
  Plane,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { KVRow } from '@/components/ui/KVRow';
import { RouteRail } from '@/components/domain/RouteRail';
import { Flight } from '@/types';
import { copy } from '@/copy';

export interface FareDetailViewProps {
  flight: Flight;
  selected?: boolean;
  onBack: () => void;
  onSelectFlight: (flightId: string) => void;
}

export const FareDetailView: React.FC<FareDetailViewProps> = ({
  flight,
  selected = false,
  onBack,
  onSelectFlight,
}) => {
  const isDirect = flight.outbound.stops === 0;

  // Realistic per-passenger breakdown components
  const baseFare = Math.round(flight.totalPricePKR * 0.78);
  const taxesAndFees = Math.round(flight.totalPricePKR * 0.16);
  const carrierSurcharges = flight.totalPricePKR - baseFare - taxesAndFees;

  const handleSelect = () => {
    onSelectFlight(flight.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.screens.rihla.fareDetail.title}
      className="fixed inset-0 z-50 flex flex-col bg-bg text-tx sm:max-w-[390px] sm:mx-auto overflow-hidden animate-fade-in"
    >
      {/* Top App Bar with back button */}
      <AppBar
        title={copy.screens.rihla.fareDetail.title}
        subtitle={`${flight.airline.name} · ${flight.outbound.flightNumber}`}
        showBack={true}
        onBack={onBack}
        actions={
          <Pill variant="brand" className="text-[10.5px] font-mono font-bold">
            PKR {flight.totalPricePKR.toLocaleString()}
          </Pill>
        }
      />

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 select-none pb-24">
        {/* Outbound Itinerary Card */}
        <div className="bg-sf rounded-[18px] border border-ln p-4 flex flex-col gap-3.5 shadow-sm">
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-ln pb-2.5">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-[8px] flex items-center justify-center text-white font-extrabold text-[11.5px] shadow-sm"
                style={{ background: flight.airline.gradient }}
              >
                {flight.airline.code}
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-tx leading-snug">
                  {flight.airline.name}
                </span>
                <span className="font-mono text-[11px] text-t3 font-medium uppercase">
                  {flight.outbound.flightNumber} · {flight.cabinClass}
                </span>
              </div>
            </div>

            <Pill variant={isDirect ? 'success' : 'ai'} className="text-[10px] px-2 py-0.5">
              {isDirect ? 'Non-stop' : `1 stop (${flight.outbound.stopAirport ?? 'DXB'})`}
            </Pill>
          </div>

          {/* Section title */}
          <div className="flex items-center gap-1.5 text-[12px] font-bold text-tx uppercase tracking-wider">
            <Plane className="w-3.5 h-3.5 text-ia transform rotate-45" />
            <span>{copy.screens.rihla.fareDetail.outboundLeg}</span>
            <span className="text-t3 font-mono font-normal ms-auto">
              {flight.departureDate}
            </span>
          </div>

          {/* Vertical RouteRail */}
          <div className="ps-1 py-1">
            <RouteRail
              origin={{
                code: flight.outbound.departureAirport,
                name: `${flight.outbound.departureCity} Jinnah Intl`,
                time: flight.outbound.departureTime,
                caption: copy.screens.rihla.fareDetail.terminalDepart,
              }}
              destination={{
                code: flight.outbound.arrivalAirport,
                name: `${flight.outbound.arrivalCity} King Abdulaziz Intl`,
                time: flight.outbound.arrivalTime,
                caption: copy.screens.rihla.fareDetail.terminalArrival,
              }}
              stops={
                flight.outbound.stops > 0 && flight.outbound.stopAirport
                  ? [
                      {
                        code: flight.outbound.stopAirport,
                        name: `${copy.screens.rihla.fareDetail.layoverText} ${flight.outbound.stopAirport}`,
                        time: '1h 45m',
                        caption: 'Transit connection',
                      },
                    ]
                  : []
              }
            />
          </div>

          {/* Flight meta tags */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-ln text-center">
            <div className="flex flex-col p-2 rounded-[11px] bg-sb">
              <span className="text-[10.5px] text-t3 font-medium">Duration</span>
              <span className="font-mono text-[12px] font-bold text-tx">
                {flight.outbound.duration}
              </span>
            </div>
            <div className="flex flex-col p-2 rounded-[11px] bg-sb">
              <span className="text-[10.5px] text-t3 font-medium">Aircraft</span>
              <span className="font-mono text-[12px] font-bold text-tx truncate">
                Boeing 777
              </span>
            </div>
            <div className="flex flex-col p-2 rounded-[11px] bg-sb">
              <span className="text-[10.5px] text-t3 font-medium">Seats</span>
              <span className="font-mono text-[12px] font-bold text-ok">
                {flight.passengers} Available
              </span>
            </div>
          </div>
        </div>

        {/* Return Itinerary Card (if round-trip) */}
        {flight.returnFlight && (
          <div className="bg-sf rounded-[18px] border border-ln p-4 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center gap-1.5 text-[12px] font-bold text-tx uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-aiq" />
              <span>{copy.screens.rihla.fareDetail.returnLeg}</span>
              <span className="text-t3 font-mono font-normal ms-auto">
                {flight.returnDate ?? '2026-10-19'}
              </span>
            </div>

            <div className="ps-1 py-1">
              <RouteRail
                origin={{
                  code: flight.returnFlight.departureAirport,
                  name: `${flight.returnFlight.departureCity} King Abdulaziz Intl`,
                  time: flight.returnFlight.departureTime,
                  caption: copy.screens.rihla.fareDetail.terminalArrival,
                }}
                destination={{
                  code: flight.returnFlight.arrivalAirport,
                  name: `${flight.returnFlight.arrivalCity} Jinnah Intl`,
                  time: flight.returnFlight.arrivalTime,
                  caption: copy.screens.rihla.fareDetail.terminalDepart,
                }}
                stops={
                  flight.returnFlight.stops > 0 && flight.returnFlight.stopAirport
                    ? [
                        {
                          code: flight.returnFlight.stopAirport,
                          name: `${copy.screens.rihla.fareDetail.layoverText} ${flight.returnFlight.stopAirport}`,
                          time: '1h 35m',
                          caption: 'Transit connection',
                        },
                      ]
                    : []
                }
              />
            </div>
          </div>
        )}

        {/* Baggage Breakdown Card */}
        <div className="bg-sf rounded-[18px] border border-ln p-4 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-bold text-tx">
              {copy.screens.rihla.fareDetail.baggageTitle}
            </h3>
            <Pill variant="neutral" className="text-[10px]">
              Per passenger
            </Pill>
          </div>

          <div className="flex flex-col gap-2.5">
            {/* Cabin baggage */}
            <div className="flex items-start gap-3 p-2.5 rounded-[12px] bg-sb">
              <div className="w-8 h-8 rounded-[9px] bg-ia/10 text-ia flex items-center justify-center flex-shrink-0 mt-0.5">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[13px] font-bold text-tx">
                  {copy.screens.rihla.fareDetail.cabinBagLabel}
                </span>
                <span className="text-[11.5px] text-t2 leading-snug">
                  {copy.screens.rihla.fareDetail.cabinBagValue}
                </span>
              </div>
            </div>

            {/* Checked baggage */}
            <div className="flex items-start gap-3 p-2.5 rounded-[12px] bg-sb">
              <div className="w-8 h-8 rounded-[9px] bg-ok/10 text-ok flex items-center justify-center flex-shrink-0 mt-0.5">
                <Luggage className="w-4 h-4" />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[13px] font-bold text-tx">
                  {copy.screens.rihla.fareDetail.checkedBagLabel}
                </span>
                <span className="text-[11.5px] text-t2 leading-snug">
                  {flight.hasCheckedBaggage
                    ? `${flight.baggage} included in ticket`
                    : 'No checked bag included. Hand baggage only (7kg).'}
                </span>
              </div>
            </div>

            {/* Zamzam allowance */}
            <div className="flex items-start gap-3 p-2.5 rounded-[12px] bg-sb">
              <div className="w-8 h-8 rounded-[9px] bg-aiq/10 text-aiq flex items-center justify-center flex-shrink-0 mt-0.5">
                <Droplets className="w-4 h-4" />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[13px] font-bold text-tx">
                  {copy.screens.rihla.fareDetail.zamzamLabel}
                </span>
                <span className="text-[11.5px] text-t2 leading-snug">
                  {copy.screens.rihla.fareDetail.zamzamValue}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Fare Rules (Change / Refund) Card */}
        <div className="bg-sf rounded-[18px] border border-ln p-4 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-bold text-tx">
              {copy.screens.rihla.fareDetail.fareRulesTitle}
            </h3>
            <Pill variant={flight.refundable ? 'success' : 'warning'} className="text-[10px]">
              {flight.refundable
                ? copy.screens.rihla.fareDetail.refundableBadge
                : copy.screens.rihla.fareDetail.nonRefundableBadge}
            </Pill>
          </div>

          <div className="flex flex-col gap-2">
            <KVRow
              label={copy.screens.rihla.fareDetail.ticketTypeLabel}
              value={copy.screens.rihla.fareDetail.ticketTypeValue}
            />
            <KVRow
              label={copy.screens.rihla.fareDetail.cancellationLabel}
              value={flight.refundPolicy}
            />
            <KVRow
              label={copy.screens.rihla.fareDetail.dateChangeLabel}
              value={copy.screens.rihla.fareDetail.dateChangeValue}
            />
            <KVRow
              label={copy.screens.rihla.fareDetail.nameChangeLabel}
              value="Non-transferable"
            />
          </div>

          {/* Warning notice for name changes */}
          <div className="flex items-start gap-2 p-2.5 rounded-[12px] bg-wn-bg border border-wn/30 text-tx text-[11px] leading-relaxed">
            <AlertCircle className="w-4 h-4 text-wn flex-shrink-0 mt-0.5" />
            <span>{copy.screens.rihla.fareDetail.nameChangeValue}</span>
          </div>
        </div>

        {/* Per-Passenger Price Breakdown Card */}
        <div className="bg-sf rounded-[18px] border border-ln p-4 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-bold text-tx">
              {copy.screens.rihla.fareDetail.priceBreakdownTitle}
            </h3>
            <span className="text-[11.5px] text-t3 font-medium">
              {copy.screens.rihla.fareDetail.passengersHeader}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <KVRow
              label={copy.screens.rihla.fareDetail.baseFareLabel}
              value={`PKR ${baseFare.toLocaleString()}`}
            />
            <KVRow
              label={copy.screens.rihla.fareDetail.taxesFeesLabel}
              value={`PKR ${taxesAndFees.toLocaleString()}`}
            />
            <KVRow
              label={copy.screens.rihla.fareDetail.carrierSurchargeLabel}
              value={`PKR ${carrierSurcharges.toLocaleString()}`}
            />
            <KVRow
              label="Per-Passenger Subtotal"
              value={`PKR ${flight.pricePerPersonPKR.toLocaleString()}`}
            />
          </div>

          <div className="h-[1px] bg-ln my-1" />

          <div className="flex items-baseline justify-between pt-1">
            <div className="flex flex-col">
              <span className="text-[13px] font-bold text-tx">
                {copy.screens.rihla.fareDetail.totalLabel}
              </span>
              <span className="text-[11px] text-t3">Inclusive of all mandatory fees</span>
            </div>
            <span className="font-mono text-[20px] font-extrabold text-tx tabular-nums">
              PKR {flight.totalPricePKR.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <footer className="fixed bottom-0 inset-x-0 sm:max-w-[390px] sm:mx-auto p-3.5 bg-sf border-t border-ln z-20 shadow-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="font-mono text-[18px] font-extrabold text-tx tabular-nums leading-none">
              PKR {flight.totalPricePKR.toLocaleString()}
            </span>
            <span className="text-[11px] text-t3 mt-0.5">2 adults · total</span>
          </div>

          <Button
            variant={selected ? 'secondary' : 'primary'}
            size="md"
            onClick={handleSelect}
            className="flex-1 max-w-[210px] font-bold shadow-brand"
          >
            {selected
              ? copy.screens.rihla.fareDetail.selectedFlightCta
              : copy.screens.rihla.fareDetail.selectFlightCta}
          </Button>
        </div>
      </footer>
    </div>
  );
};
