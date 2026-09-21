import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  Users,
  Compass,
  Lock,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { useKycStore } from '@/store/useKycStore';
import { copy } from '@/copy';

export const KycExplainerStep: React.FC = () => {
  const navigate = useNavigate();
  const { setStep } = useKycStore();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/trips');
    }
  };

  return (
    <div
      id="kyc-explainer-screen"
      className="min-h-screen bg-bg text-tx flex flex-col justify-between"
      style={{
        paddingTop: 'max(16px, env(safe-area-inset-top))',
        paddingBottom: 'max(24px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Top App Bar */}
      <div className="px-4 py-2 flex items-center justify-between border-b border-ln/60">
        <button
          type="button"
          onClick={handleBack}
          aria-label={copy.kyc.explainer.closeAria}
          className="w-8 h-8 rounded-full bg-sb border border-ln flex items-center justify-center text-t2 hover:text-tx hover:border-ls transition-colors cursor-pointer active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <span className="text-[15px] font-extrabold text-tx tracking-tight">
          {copy.kyc.title}
        </span>

        <div className="w-8" />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 px-4 py-5 flex flex-col gap-5 max-w-[390px] mx-auto w-full">
        {/* Gradient Banner: Unlock Connected Travel */}
        <div
          id="kyc-hero-banner"
          className="rounded-[20px] p-5 text-white relative overflow-hidden shadow-brand flex flex-col gap-2"
          style={{ background: 'var(--grad)' }}
        >
          <div className="flex items-center justify-between">
            <Pill
              variant="neutral"
              className="bg-white/20 text-white border-white/30 backdrop-blur-sm text-[10px] font-extrabold tracking-wider"
            >
              <Sparkles className="w-3 h-3 me-1 inline" />
              {copy.kyc.explainer.bannerTag}
            </Pill>
            <ShieldCheck className="w-6 h-6 text-white/90" />
          </div>

          <h1 className="text-[22px] font-extrabold tracking-tight leading-snug mt-1">
            {copy.kyc.explainer.bannerTitle}
          </h1>

          <p className="text-[13px] text-white/90 leading-relaxed font-medium">
            {copy.kyc.explainer.bannerSubtitle}
          </p>
        </div>

        {/* Benefits Section */}
        <div className="flex flex-col gap-3">
          <span className="text-[11px] font-bold text-t3 uppercase tracking-wider ps-1">
            {copy.kyc.explainer.benefitsTitle}
          </span>

          <div className="bg-sf border border-ln rounded-[18px] p-3.5 flex flex-col gap-3 divide-y divide-ln">
            {/* Benefit 1: Post & join trips */}
            <div className="flex items-start gap-3 pt-0">
              <div className="w-9 h-9 rounded-[11px] bg-sb border border-ln flex items-center justify-center text-ia flex-shrink-0 mt-0.5">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-tx">
                  {copy.kyc.explainer.benefitTripsTitle}
                </span>
                <span className="text-[12.5px] text-t2 leading-relaxed">
                  {copy.kyc.explainer.benefitTripsDesc}
                </span>
              </div>
            </div>

            {/* Benefit 2: Verified badge */}
            <div className="flex items-start gap-3 pt-3">
              <div className="w-9 h-9 rounded-[11px] bg-ok-bg border border-ok/30 flex items-center justify-center text-ok flex-shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[14px] font-bold text-tx">
                    {copy.kyc.explainer.benefitBadgeTitle}
                  </span>
                  <Pill variant="success" className="text-[9.5px] font-extrabold py-0.5">
                    4× ACCEPTANCE
                  </Pill>
                </div>
                <span className="text-[12.5px] text-t2 leading-relaxed">
                  {copy.kyc.explainer.benefitBadgeDesc}
                </span>
              </div>
            </div>

            {/* Benefit 3: Book up to 9 passengers */}
            <div className="flex items-start gap-3 pt-3">
              <div className="w-9 h-9 rounded-[11px] bg-sb border border-ln flex items-center justify-center text-aiq flex-shrink-0 mt-0.5">
                <Users className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-tx">
                  {copy.kyc.explainer.benefitPaxTitle}
                </span>
                <span className="text-[12.5px] text-t2 leading-relaxed">
                  {copy.kyc.explainer.benefitPaxDesc}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Note Card */}
        <div
          id="kyc-privacy-card"
          className="bg-sb/70 border border-ln rounded-[16px] p-3.5 flex items-start gap-3"
        >
          <div className="w-7 h-7 rounded-full bg-aiq/15 text-aiq flex items-center justify-center flex-shrink-0 mt-0.5">
            <Lock className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[12px] font-bold text-tx">
              {copy.kyc.explainer.privacyTitle}
            </span>
            <p className="text-[11.5px] text-t3 leading-relaxed">
              {copy.kyc.explainer.privacyNote}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA Bar */}
      <div className="px-4 pt-3 max-w-[390px] mx-auto w-full">
        <Button
          id="start-kyc-btn"
          variant="primary"
          size="lg"
          onClick={() => setStep('capture')}
          className="w-full shadow-brand"
        >
          <span>{copy.kyc.explainer.startBtn}</span>
          <ArrowRight className="w-4 h-4 ms-2" />
        </Button>
      </div>
    </div>
  );
};
