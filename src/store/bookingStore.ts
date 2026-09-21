import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Flight, PassengerData, PassengerFieldKey, SavedTraveller } from '@/types';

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

export const createInitialPassengers = (): PassengerData[] => [
  {
    id: 'pax-1',
    paxIndex: 0,
    type: 'adult',
    givenNames: '',
    surname: '',
    dateOfBirth: '',
    nationality: 'PAKISTAN (PAK)',
    documentType: 'Passport',
    documentNumber: '',
    expiryDate: '',
    contactPhone: '+92 300 8472910',
    contactEmail: 'junaid.asghar@rihla.ai',
    lowConfidenceFields: {},
  },
  {
    id: 'pax-2',
    paxIndex: 1,
    type: 'adult',
    givenNames: '',
    surname: '',
    dateOfBirth: '',
    nationality: 'PAKISTAN (PAK)',
    documentType: 'Passport',
    documentNumber: '',
    expiryDate: '',
    lowConfidenceFields: {},
  },
];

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
  isScanScreenOpen: boolean;
  isReviewScreenOpen: boolean;
  isAllFlightsOpen: boolean;
  isFiltersOpen: boolean;
  activeFareDetailFlight: Flight | null;
  pnr: string;
  passengersData: PassengerData[];
  activePassengerIndex: number;
  focusedFieldKey: PassengerFieldKey | null;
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
  setIsScanScreenOpen: (open: boolean) => void;
  setIsReviewScreenOpen: (open: boolean) => void;
  setIsAllFlightsOpen: (open: boolean) => void;
  setIsFiltersOpen: (open: boolean) => void;
  setActiveFareDetailFlight: (flight: Flight | null) => void;
  setActivePassengerIndex: (index: number) => void;
  setFocusedFieldKey: (key: PassengerFieldKey | null) => void;
  updatePassengerField: (paxIndex: number, field: PassengerFieldKey, value: string) => void;
  applySavedTraveller: (paxIndex: number, traveller: SavedTraveller) => void;
  applyScannedDocument: (paxIndex: number, docData: Partial<PassengerData>) => void;
  openReviewScreen: () => void;
  editPassengerFieldFromReview: (paxIndex: number, field: PassengerFieldKey) => void;
  confirmReviewAndReprice: () => void;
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
  isScanScreenOpen: false,
  isReviewScreenOpen: false,
  isAllFlightsOpen: false,
  isFiltersOpen: false,
  activeFareDetailFlight: null,
  pnr: 'SKY7Q2',
  passengersData: createInitialPassengers(),
  activePassengerIndex: 0,
  focusedFieldKey: null,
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
          state: 'collecting_passengers',
          isPassengerSheetOpen: true,
          isReviewScreenOpen: false,
          isScanScreenOpen: false,
          isAllFlightsOpen: false,
          isFiltersOpen: false,
          activeFareDetailFlight: null,
          activePassengerIndex: 0,
        }),

      setIsThinking: (isThinking: boolean) => set({ isThinking }),

      setIsSearching: (isSearching: boolean) => set({ isSearching }),

      setIsVoiceOpen: (isVoiceOpen: boolean) => set({ isVoiceOpen }),

      setIsPassengerSheetOpen: (isPassengerSheetOpen: boolean) =>
        set({ isPassengerSheetOpen }),

      setIsScanScreenOpen: (isScanScreenOpen: boolean) =>
        set({ isScanScreenOpen }),

      setIsReviewScreenOpen: (isReviewScreenOpen: boolean) =>
        set({ isReviewScreenOpen }),

      setIsAllFlightsOpen: (isAllFlightsOpen: boolean) => set({ isAllFlightsOpen }),

      setIsFiltersOpen: (isFiltersOpen: boolean) => set({ isFiltersOpen }),

      setActiveFareDetailFlight: (activeFareDetailFlight: Flight | null) =>
        set({ activeFareDetailFlight }),

      setActivePassengerIndex: (activePassengerIndex: number) =>
        set({ activePassengerIndex }),

      setFocusedFieldKey: (focusedFieldKey: PassengerFieldKey | null) =>
        set({ focusedFieldKey }),

      updatePassengerField: (paxIndex: number, field: PassengerFieldKey, value: string) => {
        set((prev) => {
          const existingPax = prev.passengersData[paxIndex];
          if (!existingPax) return prev;
          const targetPax: PassengerData = {
            ...existingPax,
            lowConfidenceFields: { ...existingPax.lowConfidenceFields },
          };

          // Demo shortcut: typing "0000" in document-number marks ALL fields low-confidence
          if (field === 'documentNumber' && value.includes('0000')) {
            targetPax.documentNumber = value;
            targetPax.lowConfidenceFields = {
              givenNames: true,
              surname: true,
              dateOfBirth: true,
              nationality: true,
              documentType: true,
              documentNumber: true,
              expiryDate: true,
              contactPhone: true,
              contactEmail: true,
            };
          } else {
            // Normal update: set value
            if (field === 'documentType') {
              targetPax.documentType = value as 'Passport' | 'CNIC';
            } else if (field === 'contactPhone') {
              targetPax.contactPhone = value;
            } else if (field === 'contactEmail') {
              targetPax.contactEmail = value;
            } else {
              targetPax[field] = value;
            }

            // Manual edit clears that field's low-confidence flag
            delete targetPax.lowConfidenceFields[field];
          }

          const updatedPassengers = [...prev.passengersData];
          updatedPassengers[paxIndex] = targetPax;
          return {
            passengersData: updatedPassengers,
          };
        });
      },

      applySavedTraveller: (paxIndex: number, traveller: SavedTraveller) => {
        set((prev) => {
          const existingPax = prev.passengersData[paxIndex];
          if (!existingPax) return prev;
          const targetPax: PassengerData = {
            ...existingPax,
            surname: traveller.surname,
            givenNames: traveller.givenNames,
            dateOfBirth: traveller.dateOfBirth,
            nationality: traveller.nationality,
            documentType: traveller.documentType,
            documentNumber: traveller.documentNumber,
            expiryDate: traveller.expiryDate,
            lowConfidenceFields: {},
          };

          // Pre-fills: expiry arrives flagged low-confidence
          const lowFlags: Partial<Record<PassengerFieldKey, boolean>> = {};
          if (
            traveller.fieldConfidence?.expiryDate === 'low' ||
            traveller.id === 'trav-001' ||
            traveller.givenNames.includes('JUNAID')
          ) {
            lowFlags.expiryDate = true;
          }
          if (traveller.fieldConfidence?.surname === 'low') lowFlags.surname = true;
          if (traveller.fieldConfidence?.givenNames === 'low') lowFlags.givenNames = true;
          if (traveller.fieldConfidence?.documentNumber === 'low') lowFlags.documentNumber = true;

          targetPax.lowConfidenceFields = lowFlags;
          const updatedPassengers = [...prev.passengersData];
          updatedPassengers[paxIndex] = targetPax;

          return {
            passengersData: updatedPassengers,
          };
        });
      },

      applyScannedDocument: (paxIndex: number, docData: Partial<PassengerData>) => {
        set((prev) => {
          const existingPax = prev.passengersData[paxIndex];
          if (!existingPax) return prev;
          const targetPax: PassengerData = {
            ...existingPax,
            lowConfidenceFields: { ...existingPax.lowConfidenceFields, expiryDate: true },
          };

          if (docData.givenNames) targetPax.givenNames = docData.givenNames;
          if (docData.surname) targetPax.surname = docData.surname;
          if (docData.dateOfBirth) targetPax.dateOfBirth = docData.dateOfBirth;
          if (docData.nationality) targetPax.nationality = docData.nationality;
          if (docData.documentType) targetPax.documentType = docData.documentType;
          if (docData.documentNumber) targetPax.documentNumber = docData.documentNumber;
          if (docData.expiryDate) targetPax.expiryDate = docData.expiryDate;

          const updatedPassengers = [...prev.passengersData];
          updatedPassengers[paxIndex] = targetPax;

          return {
            passengersData: updatedPassengers,
            isScanScreenOpen: false,
            isPassengerSheetOpen: true,
          };
        });
      },

      openReviewScreen: () => {
        set({
          isPassengerSheetOpen: false,
          isReviewScreenOpen: true,
          state: 'awaiting_review',
        });
      },

      editPassengerFieldFromReview: (paxIndex: number, field: PassengerFieldKey) => {
        set({
          isReviewScreenOpen: false,
          isPassengerSheetOpen: true,
          activePassengerIndex: paxIndex,
          focusedFieldKey: field,
          state: 'editing',
        });
      },

      confirmReviewAndReprice: () => {
        set({
          isReviewScreenOpen: false,
          state: 'repricing',
        });
      },

      resetBooking: () =>
        set({
          ...initialBookingData,
          passengersData: createInitialPassengers(),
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
        passengersData: state.passengersData,
        activePassengerIndex: state.activePassengerIndex,
        isPassengerSheetOpen: state.isPassengerSheetOpen,
        isReviewScreenOpen: state.isReviewScreenOpen,
        focusedFieldKey: state.focusedFieldKey,
      }),
    }
  )
);
