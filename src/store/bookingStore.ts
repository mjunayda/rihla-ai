import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Flight } from '@/types';

/**
 * EXACT state machine per SPEC §7:
 * draft → searching → options_presented → selected → collecting_passengers →
 * awaiting_review ⇄ editing → repricing → payment → issuing → confirmed | failed
 */
export type BookingState =
  | 'draft'
  | 'searching'
  | 'options_presented'
  | 'selected'
  | 'collecting_passengers'
  | 'awaiting_review'
  | 'editing'
  | 'repricing'
  | 'payment'
  | 'issuing'
  | 'confirmed'
  | 'failed';

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: string;
  isStreaming?: boolean;
  flightsShown?: boolean;
}

export interface BookingIntentData {
  state: BookingState;
  query: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  cabinClass: 'Economy' | 'Business';
  presentedFlights: Flight[];
  visibleFlightCount: number;
  selectedFlightId: string | null;
  selectedFlight: Flight | null;
  messages: ChatMessage[];
  isThinking: boolean;
  isSearching: boolean;
  isVoiceOpen: boolean;
  isPassengerSheetOpen: boolean;
  isAllFlightsOpen: boolean;
  isFiltersOpen: boolean;
  activeFareDetailFlight: Flight | null;
  pnr: string;
}

export interface BookingStore extends BookingIntentData {
  setBookingState: (state: BookingState) => void;
  setQuery: (query: string) => void;
  setIntentDetails: (details: Partial<BookingIntentData>) => void;
  addMessage: (msg: {
    role: 'user' | 'agent';
    content: string;
    flightsShown?: boolean;
    isStreaming?: boolean;
  }) => string;
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
  updateLastAgentMessage: (content: string, isStreaming?: boolean) => void;
  setPresentedFlights: (flights: Flight[]) => void;
  setVisibleFlightCount: (count: number) => void;
  selectFlight: (flight: Flight) => void;
  setIsThinking: (thinking: boolean) => void;
  setIsSearching: (searching: boolean) => void;
  setIsVoiceOpen: (open: boolean) => void;
  setIsPassengerSheetOpen: (open: boolean) => void;
  setIsAllFlightsOpen: (open: boolean) => void;
  setIsFiltersOpen: (open: boolean) => void;
  setActiveFareDetailFlight: (flight: Flight | null) => void;
  resetBooking: () => void;
}

const getFormattedTime = (): string => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedHours = hours % 12 || 12;
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
  return `${formattedHours}:${formattedMinutes} ${ampm}`;
};

const initialBookingData: BookingIntentData = {
  state: 'draft',
  query: '',
  origin: '',
  destination: '',
  departureDate: '',
  returnDate: '',
  passengers: 2,
  cabinClass: 'Economy',
  presentedFlights: [],
  visibleFlightCount: 0,
  selectedFlightId: null,
  selectedFlight: null,
  messages: [],
  isThinking: false,
  isSearching: false,
  isVoiceOpen: false,
  isPassengerSheetOpen: false,
  isAllFlightsOpen: false,
  isFiltersOpen: false,
  activeFareDetailFlight: null,
  pnr: 'SKY7Q2',
};

export const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      ...initialBookingData,

      setBookingState: (state: BookingState) => set({ state }),

      setQuery: (query: string) => set({ query }),

      setIntentDetails: (details: Partial<BookingIntentData>) =>
        set((prev) => ({
          ...prev,
          ...details,
        })),

      addMessage: (msg) => {
        const id = `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
        const timestamp = getFormattedTime();
        const newMessage: ChatMessage = {
          id,
          role: msg.role,
          content: msg.content,
          timestamp,
          isStreaming: msg.isStreaming ?? false,
          flightsShown: msg.flightsShown ?? false,
        };

        set((prev) => ({
          messages: [...prev.messages, newMessage],
        }));

        return id;
      },

      updateMessage: (id: string, updates: Partial<ChatMessage>) =>
        set((prev) => ({
          messages: prev.messages.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        })),

      updateLastAgentMessage: (content: string, isStreaming = false) =>
        set((prev) => {
          const lastIdx = [...prev.messages].reverse().findIndex((m) => m.role === 'agent');
          if (lastIdx === -1) return prev;
          const actualIdx = prev.messages.length - 1 - lastIdx;
          const target = prev.messages[actualIdx];
          if (!target) return prev;
          const updated = [...prev.messages];
          updated[actualIdx] = {
            ...target,
            content,
            isStreaming,
          };
          return { messages: updated };
        }),

      setPresentedFlights: (flights: Flight[]) =>
        set({
          presentedFlights: flights,
        }),

      setVisibleFlightCount: (count: number) =>
        set({
          visibleFlightCount: count,
        }),

      selectFlight: (flight: Flight) =>
        set({
          selectedFlightId: flight.id,
          selectedFlight: flight,
          state: 'selected',
          isPassengerSheetOpen: true,
          isAllFlightsOpen: false,
          isFiltersOpen: false,
          activeFareDetailFlight: null,
        }),

      setIsThinking: (isThinking: boolean) => set({ isThinking }),

      setIsSearching: (isSearching: boolean) => set({ isSearching }),

      setIsVoiceOpen: (isVoiceOpen: boolean) => set({ isVoiceOpen }),

      setIsPassengerSheetOpen: (isPassengerSheetOpen: boolean) =>
        set({ isPassengerSheetOpen }),

      setIsAllFlightsOpen: (isAllFlightsOpen: boolean) => set({ isAllFlightsOpen }),

      setIsFiltersOpen: (isFiltersOpen: boolean) => set({ isFiltersOpen }),

      setActiveFareDetailFlight: (activeFareDetailFlight: Flight | null) =>
        set({ activeFareDetailFlight }),

      resetBooking: () =>
        set({
          ...initialBookingData,
        }),
    }),
    {
      name: 'rihla-booking-intent',
      partialize: (state) => ({
        state: state.state,
        query: state.query,
        origin: state.origin,
        destination: state.destination,
        departureDate: state.departureDate,
        returnDate: state.returnDate,
        passengers: state.passengers,
        cabinClass: state.cabinClass,
        presentedFlights: state.presentedFlights,
        visibleFlightCount: state.visibleFlightCount,
        selectedFlightId: state.selectedFlightId,
        selectedFlight: state.selectedFlight,
        messages: state.messages,
        pnr: state.pnr,
        // Don't persist transient animations: isThinking, isSearching, isVoiceOpen
      }),
    }
  )
);
