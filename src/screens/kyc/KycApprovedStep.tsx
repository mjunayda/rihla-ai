import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  CheckCircle2,
  Compass,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { useKycStore } from '@/store/useKycStore';
import { useSessionStore } from '@/store/useSessionStore';
import { copy } from '@/copy';

export const KycApprovedStep: React.FC = () => {
  const navigate = useNavigate();
  const { completeVerification } = useKycStore();
  const { setVerified } = useSessionStore();

  useEffect(() => {
    // Ensure verified flag is set to true in session store
    setVerified(true);
    completeVerification();
  }, [setVerified, completeVerification]);

  const handleBrowseTrips = () => {
    navigate('/trips');
  };

  return (
    <div
      id="kyc-approved-screen"
      className="min-h-screen bg-bg text-tx flex flex-col justify-between"
      style={{
        paddingTop: 'max(24px, env(safe-area-inset-top))',
        paddingBottom: 'max(24px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Top Bar / Brand header */}
      <div className="px-4 flex items-center justify-center">
        <Pill variant="brand" className="text-[11px] font-extrabold tracking-wider py-1 px-3">
          <Sparkles className="w-3.5 h-3.5 me-1 inline" />
          {copy.kyc.approved.badgeLabel}
        </Pill>
      </div>

      {/* Center Success Hero Section */}
      <div className="flex-1 px-4 py-6 flex flex-col items-center justify-center text-center gap-5 max-w-[390px] mx-auto w-full">
        {/* Animated Success Shield */}
        <div className="relative flex items-center justify-center animate-modal-pop">
          {/* Glowing pulse aura */}
          <div className="absolute w-28 h-28 rounded-full bg-ok/20 blur-xl animate-pulse" />
          <div className="w-24 h-24 rounded-[28px] bg-gradient-to-tr from-ok to-aiq flex items-center justify-center text-white shadow-lg shadow-ok/30 relative z-10">
            <ShieldCheck className="w-13 h-13" />
          </div>
        </div>

        {/* Title and Subtitle */}
        <div className="flex flex-col items-center gap-1.5">
          <h1
            id="kyc-approved-title"
            className="text-[24px] font-extrabold text-tx tracking-tight"
          >
            {copy.kyc.approved.shieldLabel}
          </h1>
          <p className="text-[13.5px] text-t2 leading-relaxed max-w-[300px]">
            {copy.kyc.approved.subtitle}
          </p>
        </div>

        {/* Privacy Card: "Your document photo has been deleted. We kept only the fields above, encrypted." */}
        <div
          id="kyc-approved-privacy-card"
          className="w-full bg-sb/80 border border-ln rounded-[18px] p-4 flex items-start gap-3 text-start shadow-sm"
        >
          <div className="w-8 h-8 rounded-full bg-ok-bg text-ok flex items-center justify-center flex-shrink-0 mt-0.5">
            <Lock className="w-4 h-4" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-mono font-bold text-ok uppercase tracking-wider">
              Zero-Knowledge Retention
            </span>
            <p className="text-[12.5px] text-tx font-medium leading-relaxed">
              {copy.kyc.approved.privacyCard}
            </p>
          </div>
        </div>

        {/* Unlocked Privileges Checklist */}
        <div className="w-full bg-sf border border-ln rounded-[18px] p-3.5 flex flex-col gap-2.5 text-start shadow-sm">
          <span className="text-[10.5px] font-bold text-t3 uppercase tracking-wider ps-1">
            Unlocked Features
          </span>

          <div className="flex items-center gap-2.5 text-[12.5px] text-tx">
            <CheckCircle2 className="w-4 h-4 text-ok flex-shrink-0" />
            <span>{copy.kyc.approved.perk1}</span>
          </div>

          <div className="flex items-center gap-2.5 text-[12.5px] text-tx">
            <CheckCircle2 className="w-4 h-4 text-ok flex-shrink-0" />
            <span>{copy.kyc.approved.perk2}</span>
          </div>

          <div className="flex items-center gap-2.5 text-[12.5px] text-tx">
            <CheckCircle2 className="w-4 h-4 text-ok flex-shrink-0" />
            <span>{copy.kyc.approved.perk3}</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA Bar */}
      <div className="px-4 pt-2 flex flex-col gap-2 max-w-[390px] mx-auto w-full">
        <Button
          id="kyc-browse-trips-btn"
          variant="primary"
          size="lg"
          onClick={handleBrowseTrips}
          className="w-full shadow-brand"
        >
          <Compass className="w-4 h-4 me-2" />
          <span>{copy.kyc.approved.browseTripsBtn}</span>
          <ArrowRight className="w-4 h-4 ms-auto" />
        </Button>
      </div>
    </div>
  );
};
