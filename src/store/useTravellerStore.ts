import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SavedTraveller } from '@/types';
import { mockTravellers } from '@/mocks/travellers';

export interface TravellerState {
  travellers: SavedTraveller[];
  addTraveller: (traveller: SavedTraveller) => void;
  deleteTraveller: (id: string) => void;
  resetTravellers: () => void;
}

export const useTravellerStore = create<TravellerState>()(
  persist(
    (set) => ({
      travellers: mockTravellers,

      addTraveller: (traveller: SavedTraveller) =>
        set((state) => ({
          travellers: [traveller, ...state.travellers.filter((t) => t.id !== traveller.id)],
        })),

      deleteTraveller: (id: string) =>
        set((state) => ({
          travellers: state.travellers.filter((t) => t.id !== id),
        })),

      resetTravellers: () =>
        set({
          travellers: mockTravellers,
        }),
    }),
    {
      name: 'rihla-travellers',
    }
  )
);
