import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useKycStore, KycStep } from '@/store/useKycStore';
import { KycExplainerStep } from './KycExplainerStep';
import { KycCaptureStep } from './KycCaptureStep';
import { KycFailedStep } from './KycFailedStep';
import { KycLivenessStep } from './KycLivenessStep';
import { KycReviewStep } from './KycReviewStep';
import { KycApprovedStep } from './KycApprovedStep';

export const KycScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { step, setStep, setDemoForceCaptureFailure } = useKycStore();

  useEffect(() => {
    // Support URL param overrides for easy testing & deep linking from /dev
    const paramStep = searchParams.get('step') as KycStep | null;
    const forceFail = searchParams.get('fail');

    if (forceFail === '1' || forceFail === 'true') {
      setDemoForceCaptureFailure(true);
    }

    if (
      paramStep &&
      ['explainer', 'capture', 'failed', 'liveness', 'review', 'approved'].includes(
        paramStep
      )
    ) {
      setStep(paramStep);
    }
  }, [searchParams, setStep, setDemoForceCaptureFailure]);

  switch (step) {
    case 'capture':
      return <KycCaptureStep />;
    case 'failed':
      return <KycFailedStep />;
    case 'liveness':
      return <KycLivenessStep />;
    case 'review':
      return <KycReviewStep />;
    case 'approved':
      return <KycApprovedStep />;
    case 'explainer':
    default:
      return <KycExplainerStep />;
  }
};
