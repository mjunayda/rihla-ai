import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PinCategory } from '@/types';

export interface DiscoverState {
  savedPinIds: Record<string, boolean>;
  toggleSavePin: (pinId: string) => void;
  isPinSaved: (pinId: string) => boolean;
  selectedCategory: PinCategory;
  setSelectedCategory: (category: PinCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

export const useDiscoverStore = create<DiscoverState>()(
  persist(
    (set, get) => ({
      savedPinIds: {
        'PIN-HUNZA': true, // initial wishlist item for rich presentation
      },

      toggleSavePin: (pinId: string) => {
        set((state) => {
          const current = !!state.savedPinIds[pinId];
          return {
            savedPinIds: {
              ...state.savedPinIds,
              [pinId]: !current,
            },
          };
        });
      },

      isPinSaved: (pinId: string) => {
        return !!get().savedPinIds[pinId];
      },

      selectedCategory: 'All',
      setSelectedCategory: (category: PinCategory) => {
        set({ selectedCategory: category });
      },

      searchQuery: '',
      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
      },

      resetFilters: () => {
        set({ selectedCategory: 'All', searchQuery: '' });
      },
    }),
    {
      name: 'rihla-discover',
    }
  )
);
