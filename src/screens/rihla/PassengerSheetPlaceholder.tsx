import React from 'react';
import { Camera, UserCheck, Edit3, Sparkles, CheckCircle2 } from 'lucide-react';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { Flight } from '@/types';
import { copy } from '@/copy';

export interface PassengerSheetPlaceholderProps {
  isOpen: boolean;
  onClose: () => void;
  flight: Flight | null;
}

export const PassengerSheetPlaceholder: React.FC<PassengerSheetPlaceholderProps> = ({
  isOpen,
  onClose,
  flight,
}) => {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={copy.screens.rihla.passengerSheet.title}
      className="max-h-[86vh]"
    >
      <div className="flex flex-col gap-4 select-none pb-2">
        {/* Selected Flight Summary Card */}
        {flight && (
          <div className="p-3.5 rounded-[16px] bg-sb border border-ln flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-8 h-8 rounded-[9px] flex items-center justify-center text-white font-extrabold text-[12px] shadow-sm flex-shrink-0"
                style={{ background: flight.airline.gradient }}
              >
                {flight.airline.code}
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13.5px] font-bold text-tx truncate">
                    {flight.airline.name} {flight.outbound.flightNumber}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-ok flex-shrink-0" />
                </div>
                <span className="text-[11.5px] text-t3">
                  {flight.origin} → {flight.destination} · {flight.outbound.departureTime} · 2 Seats
                </span>
              </div>
            </div>

            <div className="text-end flex-shrink-0">
              <span className="font-mono text-[14px] font-extrabold text-tx tabular-nums">
                PKR {flight.totalPricePKR.toLocaleString()}
              </span>
              <div className="text-[10.5px] text-ok font-semibold">Fare Locked</div>
            </div>
          </div>
        )}

        {/* Informational Task-10 alert notice */}
        <div className="p-3 rounded-[14px] bg-ia/10 border border-ia/30 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-ia flex-shrink-0 mt-0.5" />
          <div className="flex flex-col text-[12px] leading-relaxed">
            <span className="font-bold text-tx">
              {copy.screens.rihla.passengerSheet.placeholderAlertTitle}
            </span>
            <span className="text-t2 mt-0.5">
              {copy.screens.rihla.passengerSheet.placeholderAlertBody}
            </span>
          </div>
        </div>

        {/* 3 Fill Paths Options (SPEC §6 Flow E) */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[12.5px] font-bold text-tx uppercase tracking-wider">
            Fill Passenger Details
          </span>

          {/* Option 1: Scan Passport / CNIC */}
          <button
            type="button"
            onClick={onClose}
            className="p-3.5 rounded-[16px] bg-sf border border-ia/40 hover:border-ia flex items-center justify-between gap-3 text-start cursor-pointer transition-all hover:bg-ia/5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[11px] bg-ia/15 text-ia flex items-center justify-center flex-shrink-0">
                <Camera className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13.5px] font-bold text-tx">
                    {copy.screens.rihla.passengerSheet.scanOptionTitle}
                  </span>
                  <Pill variant="ai" className="text-[9px] px-1.5 py-0">
                    {copy.screens.rihla.passengerSheet.scanFastBadge}
                  </Pill>
                </div>
                <span className="text-[11.5px] text-t3">
                  {copy.screens.rihla.passengerSheet.scanOptionDesc}
                </span>
              </div>
            </div>
          </button>

          {/* Option 2: Saved Travellers */}
          <button
            type="button"
            onClick={onClose}
            className="p-3.5 rounded-[16px] bg-sf border border-ln hover:border-ls flex items-center justify-between gap-3 text-start cursor-pointer transition-all hover:bg-sb focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[11px] bg-ok/15 text-ok flex items-center justify-center flex-shrink-0">
                <UserCheck className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13.5px] font-bold text-tx">
                    {copy.screens.rihla.passengerSheet.savedOptionTitle}
                  </span>
                  <Pill variant="brand" className="text-[9px] px-1.5 py-0">
                    {copy.screens.rihla.passengerSheet.savedBadge}
                  </Pill>
                </div>
                <span className="text-[11.5px] text-t3">
                  {copy.screens.rihla.passengerSheet.savedOptionDesc}
                </span>
              </div>
            </div>
          </button>

          {/* Option 3: Enter Manually */}
          <button
            type="button"
            onClick={onClose}
            className="p-3.5 rounded-[16px] bg-sf border border-ln hover:border-ls flex items-center justify-between gap-3 text-start cursor-pointer transition-all hover:bg-sb focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[11px] bg-sb text-t2 flex items-center justify-center flex-shrink-0 border border-ln">
                <Edit3 className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[13.5px] font-bold text-tx">
                  {copy.screens.rihla.passengerSheet.manualOptionTitle}
                </span>
                <span className="text-[11.5px] text-t3">
                  {copy.screens.rihla.passengerSheet.manualOptionDesc}
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Close Button */}
        <div className="pt-2">
          <Button variant="neutral" size="md" onClick={onClose} className="w-full">
            {copy.screens.rihla.passengerSheet.closeCta}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
};
