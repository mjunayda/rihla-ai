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
  bio: string;
}

export interface SessionState extends SessionData {
  setOnboarded: (onboarded: boolean) => void;
  setPhone: (phone: string) => void;
  setName: (name: string) => void;
  setHandle: (handle: string) => void;
  setHomeAirport: (airport: string) => void;
  setInterests: (interests: string[]) => void;
  setVerified: (verified: boolean) => void;
  setBio: (bio: string) => void;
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
  verified: true,
  bio: 'Alpine enthusiast & autonomous travel advocate. 6 countries and counting across South Asia, Middle East & Caucasus.',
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
      setBio: (bio: string) => set({ bio }),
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
