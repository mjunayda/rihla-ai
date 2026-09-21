import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useSessionStore } from './useSessionStore';

export type KycStep =
  | 'explainer'
  | 'capture'
  | 'failed'
  | 'liveness'
  | 'review'
  | 'approved';

export interface KycExtractedData {
  surname: string;
  givenNames: string;
  docNumber: string;
  dob: string;
  nationality: string;
  expiry: string;
  expiryFlagged: boolean;
}

export interface KycState {
  step: KycStep;
  demoForceCaptureFailure: boolean;
  extractedData: KycExtractedData;

  setStep: (step: KycStep) => void;
  setDemoForceCaptureFailure: (force: boolean) => void;
  setExpiryFlagged: (flagged: boolean) => void;
  updateExtractedData: (data: Partial<KycExtractedData>) => void;
  resetKyc: () => void;
  completeVerification: () => void;
}

const defaultExtractedData: KycExtractedData = {
  surname: 'ASGHAR',
  givenNames: 'MUHAMMAD JUNAID',
  docNumber: 'AB1234567',
  dob: '14/03/1992',
  nationality: 'PAK',
  expiry: '30/09/2028',
  expiryFlagged: true,
};

export const useKycStore = create<KycState>()(
  persist(
    (set) => ({
      step: 'explainer',
      demoForceCaptureFailure: false,
      extractedData: { ...defaultExtractedData },

      setStep: (step: KycStep) => set({ step }),

      setDemoForceCaptureFailure: (demoForceCaptureFailure: boolean) =>
        set({ demoForceCaptureFailure }),

      setExpiryFlagged: (expiryFlagged: boolean) =>
        set((state) => ({
          extractedData: { ...state.extractedData, expiryFlagged },
        })),

      updateExtractedData: (data: Partial<KycExtractedData>) =>
        set((state) => ({
          extractedData: { ...state.extractedData, ...data },
        })),

      resetKyc: () =>
        set({
          step: 'explainer',
          demoForceCaptureFailure: false,
          extractedData: { ...defaultExtractedData },
        }),

      completeVerification: () => {
        // 1. Move KYC state machine to approved
        set({ step: 'approved' });
        // 2. Set session store verified flag to true
        useSessionStore.getState().setVerified(true);
      },
    }),
    {
      name: 'rihla-kyc',
    }
  )
);
