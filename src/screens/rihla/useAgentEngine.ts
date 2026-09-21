import { useRef, useCallback, useEffect } from 'react';
import { useBookingStore } from '@/store/bookingStore';
import { mockFlights } from '@/mocks/flights';
import { copy } from '@/copy';

export const isDemoQuery = (input: string): boolean => {
  const normalized = input.toLowerCase().trim();
  // Matches "Karachi to Jeddah on the 12th, back a week later, two of us" or semantic equivalents
  return (
    normalized.includes('karachi') &&
    normalized.includes('jeddah') &&
    (normalized.includes('12') || normalized.includes('week') || normalized.includes('two'))
  );
};

export const useAgentEngine = () => {
  const {
    state,
    setBookingState,
    setQuery,
    setIntentDetails,
    addMessage,
    updateLastAgentMessage,
    setPresentedFlights,
    setVisibleFlightCount,
    selectFlight,
    setIsThinking,
    setIsSearching,
    setIsPassengerSheetOpen,
    resetBooking,
    visibleFlightCount,
    presentedFlights,
  } = useBookingStore();

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, [clearAllTimers]);

  const runScriptedTimeline = useCallback(
    (queryText: string) => {
      clearAllTimers();

      // Step 1: User message added
      setQuery(queryText);
      addMessage({ role: 'user', content: queryText });

      // Transition to state 'searching'
      setBookingState('searching');
      setIntentDetails({
        origin: 'KHI',
        destination: 'JED',
        departureDate: '2026-10-12',
        returnDate: '2026-10-19',
        passengers: 2,
        cabinClass: 'Economy',
      });

      // Step 2: ThinkingDots for 1.2s (1200ms)
      setIsThinking(true);

      const t1 = window.setTimeout(() => {
        setIsThinking(false);

        // Step 3: Typewriter-streamed reply restating KHI->JED
        const fullRestatement = copy.screens.rihla.scriptedRestatement;
        addMessage({ role: 'agent', content: '', isStreaming: true });

        let charIndex = 0;
        const typewriterInterval = window.setInterval(() => {
          charIndex += 2;
          if (charIndex <= fullRestatement.length) {
            updateLastAgentMessage(fullRestatement.slice(0, charIndex), true);
          } else {
            clearInterval(typewriterInterval);
            updateLastAgentMessage(fullRestatement, false);

            // Step 4: Searching state for 1.8s (1800ms)
            setIsSearching(true);

            const t2 = window.setTimeout(() => {
              setIsSearching(false);

              // Step 5: Transition to 'options_presented'
              setBookingState('options_presented');

              // Load 4 flights from flights.ts
              const targetFlights = mockFlights.slice(0, 4);
              setPresentedFlights(targetFlights);

              // 4 FlightCards appear one by one, 600ms apart
              setVisibleFlightCount(1);

              const tCard2 = window.setTimeout(() => {
                setVisibleFlightCount(2);
              }, 600);

              const tCard3 = window.setTimeout(() => {
                setVisibleFlightCount(3);
              }, 1200);

              const tCard4 = window.setTimeout(() => {
                setVisibleFlightCount(4);

                // Add short summary message after cards appear
                const tSummary = window.setTimeout(() => {
                  addMessage({
                    role: 'agent',
                    content: copy.screens.rihla.scriptedSummary,
                    flightsShown: true,
                  });
                }, 400);

                timersRef.current.push(tSummary);
              }, 1800);

              timersRef.current.push(tCard2, tCard3, tCard4);
            }, 1800); // 1.8s searching delay

            timersRef.current.push(t2);
          }
        }, 25);
      }, 1200); // 1.2s ThinkingDots delay

      timersRef.current.push(t1);
    },
    [
      clearAllTimers,
      setQuery,
      addMessage,
      setBookingState,
      setIntentDetails,
      setIsThinking,
      updateLastAgentMessage,
      setIsSearching,
      setPresentedFlights,
      setVisibleFlightCount,
    ]
  );

  const runFallbackTimeline = useCallback(
    (freeText: string) => {
      clearAllTimers();

      // User sends free text
      addMessage({ role: 'user', content: freeText });

      // ThinkingDots for 800ms
      setIsThinking(true);

      const tFallback = window.setTimeout(() => {
        setIsThinking(false);
        addMessage({
          role: 'agent',
          content: `${copy.screens.rihla.fallbackReply} ${copy.screens.rihla.fallbackPromptExample} "${copy.screens.rihla.demoPromptQuery}"`,
        });
      }, 800);

      timersRef.current.push(tFallback);
    },
    [clearAllTimers, addMessage, setIsThinking]
  );

  const handleSendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      if (isDemoQuery(trimmed)) {
        runScriptedTimeline(trimmed);
      } else {
        runFallbackTimeline(trimmed);
      }
    },
    [runScriptedTimeline, runFallbackTimeline]
  );

  const handleSelectFlight = useCallback(
    (flightId: string) => {
      const flight =
        presentedFlights.find((f) => f.id === flightId) ||
        mockFlights.find((f) => f.id === flightId);
      if (!flight) return;

      selectFlight(flight);

      // Format exact one-line restatement per SPEC §6 / prompt:
      // "Emirates EK603, departing 09:45 — 2 seats at Rs 164,500 total."
      const cleanFlightNumber = flight.outbound.flightNumber.replace(/\s+/g, ' ').replace(/-/g, '');
      const oneLineRestatement = `${flight.airline.name} ${cleanFlightNumber}, departing ${flight.outbound.departureTime} — ${flight.passengers} seats at Rs ${flight.totalPricePKR.toLocaleString()} total.`;

      addMessage({
        role: 'agent',
        content: oneLineRestatement,
        flightsShown: true,
      });

      setIsPassengerSheetOpen(true);
    },
    [presentedFlights, selectFlight, addMessage, setIsPassengerSheetOpen]
  );

  return {
    state,
    visibleFlightCount,
    presentedFlights,
    handleSendMessage,
    handleSelectFlight,
    resetBooking,
    runScriptedTimeline,
  };
};
