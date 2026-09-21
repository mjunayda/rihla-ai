import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SessionData {
  onboarded: boolean;
  phone: string;
  name: string;
  handle: string;
  homeAirport: string;
  interests: string[];
  verified: boolean;
}

export interface SessionState extends SessionData {
  setOnboarded: (onboarded: boolean) => void;
  setPhone: (phone: string) => void;
  setName: (name: string) => void;
  setHandle: (handle: string) => void;
  setHomeAirport: (airport: string) => void;
  setInterests: (interests: string[]) => void;
  setVerified: (verified: boolean) => void;
  setSession: (data: Partial<SessionData>) => void;
  resetSession: () => void;
}

const defaultSession: SessionData = {
  onboarded: false,
  phone: '+92 300 1234567',
  name: 'Muhammad Junaid',
  handle: '@junaid.travels',
  homeAirport: 'LHE',
  interests: ['Mountains', 'Umrah & Ziyarat', 'City breaks'],
  verified: false,
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      ...defaultSession,
      onboarded: false,

      setOnboarded: (onboarded: boolean) => set({ onboarded }),
      setPhone: (phone: string) => set({ phone }),
      setName: (name: string) => set({ name }),
      setHandle: (handle: string) => set({ handle }),
      setHomeAirport: (homeAirport: string) => set({ homeAirport }),
      setInterests: (interests: string[]) => set({ interests }),
      setVerified: (verified: boolean) => set({ verified }),
      setSession: (data: Partial<SessionData>) =>
        set((state) => ({
          ...state,
          ...data,
        })),
      resetSession: () =>
        set({
          ...defaultSession,
          onboarded: false,
          verified: false,
        }),
    }),
    {
      name: 'rihla-session',
    }
  )
);
