import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { Toggle } from '@/components/ui/Toggle';
import { Modal } from '@/components/ui/Modal';
import { Toast } from '@/components/ui/Toast';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/copy';
import { useTripsStore } from '@/store/useTripsStore';
import {
  ShieldAlert,
  Radio,
  MapPin,
  CheckCircle2,
  Sun,
  DollarSign,
  PhoneCall,
} from 'lucide-react';

export const SafetyPanelScreen: React.FC = () => {
  const { tripId = 'TRIP-001' } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const { getTripById, liveLocationSharing, toggleLiveLocation, triggerSOS } =
    useTripsStore();

  const trip = getTripById(tripId);
  const isSharingLocation = !!liveLocationSharing[tripId];

  const [isSosModalOpen, setIsSosModalOpen] = useState(false);
  const [showSosToast, setShowSosToast] = useState(false);

  const handleSosConfirm = () => {
    triggerSOS(tripId);
    setIsSosModalOpen(false);
    setShowSosToast(true);
  };

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen">
      {/* Toast feedback */}
      <Toast
        isOpen={showSosToast}
        onClose={() => setShowSosToast(false)}
        variant="error"
        message={copy.screens.trips.safety.sosSuccessToast}
        durationMs={5000}
      />

      <AppBar
        title={copy.screens.trips.safety.title}
        subtitle={trip ? trip.title : copy.screens.trips.safety.subtitle}
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 p-4 flex flex-col gap-5 pb-12 overflow-y-auto">
        {/* ========================================================================= */}
        {/* 1. SOS EMERGENCY SECTION                                                 */}
        {/* ========================================================================= */}
        <div className="bg-sf border-2 border-er/40 rounded-[20px] p-4 flex flex-col gap-3.5 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-[12px] bg-er-bg text-er flex items-center justify-center">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[16px] font-extrabold text-tx">
                  {copy.screens.trips.safety.sosTitle}
                </h3>
                <span className="text-[12px] text-t3">
                  Direct connection to 24/7 emergency response
                </span>
              </div>
            </div>
            <Pill variant="error" className="text-[10px] font-bold">
              24/7 PRIORITY
            </Pill>
          </div>

          <p className="text-[13px] text-t2 leading-relaxed">
            {copy.screens.trips.safety.sosDescription}
          </p>

          <Button
            id="trigger-sos-btn"
            variant="danger"
            size="lg"
            onClick={() => setIsSosModalOpen(true)}
            className="w-full font-extrabold tracking-wide"
          >
            <PhoneCall className="w-4 h-4 me-2 animate-pulse" />
            {copy.screens.trips.safety.sosBtn}
          </Button>
        </div>

        {/* ========================================================================= */}
        {/* 2. SHARE LIVE LOCATION TOGGLE                                             */}
        {/* ========================================================================= */}
        <div className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-[10px] bg-sb text-ia flex items-center justify-center">
                <Radio className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[14.5px] font-bold text-tx">
                  {copy.screens.trips.safety.locationShareTitle}
                </span>
                <span className="text-[11.5px] text-t3">
                  Real-time GPS coordinates
                </span>
              </div>
            </div>

            <Toggle
              checked={isSharingLocation}
              onChange={() => toggleLiveLocation(tripId)}
              label={copy.screens.trips.safety.locationShareTitle}
            />
          </div>

          <p className="text-[12.5px] text-t2">
            {copy.screens.trips.safety.locationShareDesc}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-ln">
            <span className="text-[12px] text-t3 font-medium">Status</span>
            {isSharingLocation ? (
              <Pill variant="success" className="text-[10px] font-bold">
                <CheckCircle2 className="w-3 h-3 me-1" />
                {copy.screens.trips.safety.locationActiveBadge}
              </Pill>
            ) : (
              <Pill variant="neutral" className="text-[10px] font-bold">
                {copy.screens.trips.safety.locationInactiveBadge}
              </Pill>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. SAFETY GUIDELINES & TIPS                                               */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-3">
          <h3 className="text-[14px] font-bold text-tx uppercase tracking-wider">
            {copy.screens.trips.safety.tipsTitle}
          </h3>

          <div className="flex flex-col gap-2.5">
            {/* Tip 1: Identity */}
            <div className="p-3.5 rounded-[16px] bg-sf border border-ln flex items-start gap-3">
              <div className="w-8 h-8 rounded-[9px] bg-ok-bg text-ok flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[13.5px] font-bold text-tx">
                  {copy.screens.trips.safety.tip1Title}
                </span>
                <span className="text-[12px] text-t2 mt-0.5">
                  {copy.screens.trips.safety.tip1Desc}
                </span>
              </div>
            </div>

            {/* Tip 2: Daylight */}
            <div className="p-3.5 rounded-[16px] bg-sf border border-ln flex items-start gap-3">
              <div className="w-8 h-8 rounded-[9px] bg-wn-bg text-wn flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sun className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[13.5px] font-bold text-tx">
                  {copy.screens.trips.safety.tip2Title}
                </span>
                <span className="text-[12px] text-t2 mt-0.5">
                  {copy.screens.trips.safety.tip2Desc}
                </span>
              </div>
            </div>

            {/* Tip 3: Checkpoints */}
            <div className="p-3.5 rounded-[16px] bg-sf border border-ln flex items-start gap-3">
              <div className="w-8 h-8 rounded-[9px] bg-sb text-ia flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[13.5px] font-bold text-tx">
                  {copy.screens.trips.safety.tip3Title}
                </span>
                <span className="text-[12px] text-t2 mt-0.5">
                  {copy.screens.trips.safety.tip3Desc}
                </span>
              </div>
            </div>

            {/* Tip 4: Expense Guarantee */}
            <div className="p-3.5 rounded-[16px] bg-sf border border-ln flex items-start gap-3">
              <div className="w-8 h-8 rounded-[9px] bg-sb text-aiq flex items-center justify-center flex-shrink-0 mt-0.5">
                <DollarSign className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[13.5px] font-bold text-tx">
                  {copy.screens.trips.safety.tip4Title}
                </span>
                <span className="text-[12px] text-t2 mt-0.5">
                  {copy.screens.trips.safety.tip4Desc}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={isSosModalOpen}
        onClose={() => setIsSosModalOpen(false)}
        title={copy.screens.trips.safety.sosModalTitle}
        description={copy.screens.trips.safety.sosModalDesc}
        actions={
          <div className="flex items-center gap-2 w-full pt-2">
            <Button
              variant="neutral"
              size="md"
              onClick={() => setIsSosModalOpen(false)}
              className="flex-1"
            >
              {copy.screens.trips.safety.sosModalCancel}
            </Button>
            <Button
              id="confirm-sos-modal-btn"
              variant="danger"
              size="md"
              onClick={handleSosConfirm}
              className="flex-1"
            >
              {copy.screens.trips.safety.sosModalConfirm}
            </Button>
          </div>
        }
      />
    </div>
  );
};
