import React, { useState } from 'react';
import { Trip } from '@/types';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { Stepper } from '@/components/ui/Stepper';
import { copy } from '@/copy';
import { useTripsStore } from '@/store/useTripsStore';
import { CheckCircle2, Send, Calendar, ShieldCheck } from 'lucide-react';

export interface JoinRequestSheetProps {
  isOpen: boolean;
  onClose: () => void;
  trip: Trip;
}

export const JoinRequestSheet: React.FC<JoinRequestSheetProps> = ({
  isOpen,
  onClose,
  trip,
}) => {
  const { sendJoinRequest } = useTripsStore();
  const [seats, setSeats] = useState(1);
  const [note, setNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendJoinRequest(trip.id, note, seats);
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setNote('');
    setSeats(1);
    onClose();
  };

  const maxSeats = Math.max(1, trip.availableSeats || 1);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={handleClose}
      title={copy.screens.trips.joinRequest.sheetTitle}
    >
      <div className="flex flex-col gap-4 text-tx">
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Trip summary card */}
            <div className="bg-sb border border-ln rounded-[16px] p-3 flex flex-col gap-2">
              <span className="text-[14px] font-bold text-tx leading-snug">
                {trip.title}
              </span>
              <div className="flex items-center gap-3 text-[12px] font-mono text-t2">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-ia" />
                  <span>{trip.dates}</span>
                </div>
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-ok" />
                  <span>{trip.host.name}</span>
                </div>
              </div>
            </div>

            {/* Seats Stepper */}
            <div className="flex items-center justify-between p-3 rounded-[14px] bg-sf border border-ln">
              <div className="flex flex-col">
                <span className="text-[13.5px] font-bold text-tx">
                  {copy.screens.trips.joinRequest.seatsToRequestLabel}
                </span>
                <span className="text-[11.5px] text-t3">
                  {trip.availableSeats} seats remaining in vehicle
                </span>
              </div>
              <Stepper
                value={seats}
                min={1}
                max={maxSeats}
                onChange={setSeats}
                ariaLabel={copy.screens.trips.joinRequest.seatsToRequestLabel}
              />
            </div>

            {/* Note to host */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="join-note" className="text-[12.5px] font-semibold text-t2">
                {copy.screens.trips.joinRequest.noteLabel}
              </label>
              <textarea
                id="join-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={copy.screens.trips.joinRequest.notePlaceholder}
                className="w-full p-3 rounded-[14px] bg-sf border border-ln text-tx text-[14px] placeholder:text-t3 focus:outline-none focus:border-ia focus:ring-2 focus:ring-ia/20 resize-none transition-all"
              />
            </div>

            {/* Per person cost note */}
            <div className="flex items-center justify-between px-1 text-[12.5px]">
              <span className="text-t3">{copy.screens.trips.perPersonSuffix}</span>
              <span className="font-mono font-bold text-ia text-[14px] tabular-nums">
                PKR {trip.perPersonCostPKR.toLocaleString()}
              </span>
            </div>

            {/* Submit button */}
            <Button
              id="submit-join-request-btn"
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-1"
            >
              <Send className="w-4 h-4 me-2" />
              {copy.screens.trips.joinRequest.submitRequestBtn}
            </Button>
          </form>
        ) : (
          /* Confirmation State */
          <div className="flex flex-col items-center text-center py-4 gap-3">
            <div className="w-14 h-14 rounded-full bg-ok-bg text-ok flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-[17px] font-extrabold text-tx">
                Request Submitted
              </h3>
              <p className="text-[13.5px] text-t2 max-w-[280px]">
                {copy.screens.trips.joinRequest.confirmNotice}
              </p>
            </div>
            <div className="w-full p-3 rounded-[14px] bg-sb border border-ln text-[12px] text-t3 font-mono mt-2">
              Trip: {trip.title} · {seats} seat(s)
            </div>
            <Button
              id="done-join-request-btn"
              variant="primary"
              size="md"
              onClick={handleClose}
              className="w-full mt-2"
            >
              {copy.screens.trips.joinRequest.doneBtn}
            </Button>
          </div>
        )}
      </div>
    </BottomSheet>
  );
};
