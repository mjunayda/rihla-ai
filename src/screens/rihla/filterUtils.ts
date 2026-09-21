import { Flight } from '@/types';

export type StopsFilter = 'any' | 'nonstop' | '1plus';
export type TimeBandFilter = 'any' | 'early' | 'morning' | 'afternoon' | 'evening';
export type BaggageFilter = 'any' | 'checked' | 'hand-only';
export type SortOption = 'price_asc' | 'price_desc' | 'duration_asc' | 'departure_asc';

export interface FlightFilters {
  stops: StopsFilter;
  timeBand: TimeBandFilter;
  baggage: BaggageFilter;
  refundableOnly: boolean;
  sortBy: SortOption;
}

export const defaultFlightFilters: FlightFilters = {
  stops: 'any',
  timeBand: 'any',
  baggage: 'any',
  refundableOnly: false,
  sortBy: 'price_asc',
};

export const parseDurationMinutes = (duration: string): number => {
  const hoursMatch = duration.match(/(\d+)\s*h/i);
  const minutesMatch = duration.match(/(\d+)\s*m/i);
  const hours = hoursMatch && hoursMatch[1] ? parseInt(hoursMatch[1], 10) : 0;
  const minutes = minutesMatch && minutesMatch[1] ? parseInt(minutesMatch[1], 10) : 0;
  return hours * 60 + minutes;
};

export const parseDepartureHour = (time: string): number => {
  const [h] = time.split(':');
  return parseInt(h || '0', 10);
};

export const filterAndSortFlights = (
  flights: Flight[],
  filters: FlightFilters
): Flight[] => {
  const filtered = flights.filter((flight) => {
    // 1. Stops filter
    if (filters.stops === 'nonstop' && flight.outbound.stops !== 0) return false;
    if (filters.stops === '1plus' && flight.outbound.stops < 1) return false;

    // 2. Departure time bands
    if (filters.timeBand !== 'any') {
      const hour = parseDepartureHour(flight.outbound.departureTime);
      if (filters.timeBand === 'early' && (hour < 0 || hour >= 6)) return false;
      if (filters.timeBand === 'morning' && (hour < 6 || hour >= 12)) return false;
      if (filters.timeBand === 'afternoon' && (hour < 12 || hour >= 18)) return false;
      if (filters.timeBand === 'evening' && hour < 18) return false;
    }

    // 3. Baggage
    if (filters.baggage === 'checked' && !flight.hasCheckedBaggage) return false;
    if (filters.baggage === 'hand-only' && flight.hasCheckedBaggage) return false;

    // 4. Refundable
    if (filters.refundableOnly && !flight.refundable) return false;

    return true;
  });

  // 5. Sort
  return filtered.sort((a, b) => {
    switch (filters.sortBy) {
      case 'price_asc':
        return a.totalPricePKR - b.totalPricePKR;
      case 'price_desc':
        return b.totalPricePKR - a.totalPricePKR;
      case 'duration_asc':
        return (
          parseDurationMinutes(a.outbound.duration) -
          parseDurationMinutes(b.outbound.duration)
        );
      case 'departure_asc':
        return a.outbound.departureTime.localeCompare(b.outbound.departureTime);
      default:
        return 0;
    }
  });
};

export const getActiveFilterCount = (filters: FlightFilters): number => {
  let count = 0;
  if (filters.stops !== 'any') count += 1;
  if (filters.timeBand !== 'any') count += 1;
  if (filters.baggage !== 'any') count += 1;
  if (filters.refundableOnly) count += 1;
  if (filters.sortBy !== 'price_asc') count += 1;
  return count;
};
