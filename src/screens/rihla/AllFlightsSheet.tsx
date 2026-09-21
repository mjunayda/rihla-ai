import React from 'react';
import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { FlightCompactRow } from '@/components/domain/FlightCompactRow';
import { Flight } from '@/types';
import { FlightFilters, getActiveFilterCount } from './filterUtils';
import { copy } from '@/copy';

export interface AllFlightsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  flights: Flight[];
  totalFlightCount: number;
  selectedFlightId: string | null;
  onSelectFlight: (flightId: string) => void;
  onViewDetail: (flight: Flight) => void;
  onOpenFilters: () => void;
  filters: FlightFilters;
  onQuickToggleFilter: (type: 'nonstop' | 'checked' | 'refundable') => void;
  onResetFilters: () => void;
}

export const AllFlightsSheet: React.FC<AllFlightsSheetProps> = ({
  isOpen,
  onClose,
  flights,
  totalFlightCount,
  selectedFlightId,
  onSelectFlight,
  onViewDetail,
  onOpenFilters,
  filters,
  onQuickToggleFilter,
  onResetFilters,
}) => {
  const activeFiltersCount = getActiveFilterCount(filters);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={`${copy.screens.rihla.allFlightsSheet.title} (${totalFlightCount})`}
      className="max-h-[86vh]"
    >
      <div className="flex flex-col gap-3 min-h-0 select-none">
        {/* Route info subtitle */}
        <div className="flex items-center justify-between pb-1 border-b border-ln text-[12px] text-t3">
          <span className="truncate">{copy.screens.rihla.allFlightsSheet.subtitle}</span>
          <span className="font-mono text-tx font-bold flex-shrink-0 ms-2">
            PKR {flights[0]?.totalPricePKR.toLocaleString() ?? '48,000'}+
          </span>
        </div>

        {/* Toolbar: Match Count + Filters button */}
        <div className="flex items-center justify-between gap-2 py-1">
          <span className="text-[12.5px] font-bold text-tx">
            {copy.screens.rihla.allFlightsSheet.showingCount
              .replace('{count}', flights.length.toString())
              .replace('{total}', totalFlightCount.toString())}
          </span>

          <Button
            variant={activeFiltersCount > 0 ? 'primary' : 'neutral'}
            size="sm"
            onClick={onOpenFilters}
            className="gap-1.5 h-[34px] px-3 font-bold"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{copy.screens.rihla.allFlightsSheet.filterButton}</span>
            {activeFiltersCount > 0 && (
              <span className="ms-1 w-4 h-4 rounded-full bg-white text-ia text-[10px] font-extrabold flex items-center justify-center leading-none">
                {activeFiltersCount}
              </span>
            )}
          </Button>
        </div>

        {/* Quick Filter Chips Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar -mx-1 px-1">
          <FilterChip
            selected={filters.stops === 'nonstop'}
            onClick={() => onQuickToggleFilter('nonstop')}
            className="flex-shrink-0 text-[11px] py-1"
          >
            Non-stop
          </FilterChip>
          <FilterChip
            selected={filters.baggage === 'checked'}
            onClick={() => onQuickToggleFilter('checked')}
            className="flex-shrink-0 text-[11px] py-1"
          >
            Checked bag
          </FilterChip>
          <FilterChip
            selected={filters.refundableOnly}
            onClick={() => onQuickToggleFilter('refundable')}
            className="flex-shrink-0 text-[11px] py-1"
          >
            Refundable
          </FilterChip>
          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-[11px] font-bold text-ia px-2 py-1 hover:underline cursor-pointer flex-shrink-0"
            >
              Reset
            </button>
          )}
        </div>

        {/* Flights List */}
        <div className="flex flex-col gap-2.5 pt-1 overflow-y-auto max-h-[58vh]">
          {flights.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 px-4 text-center bg-sb/50 rounded-[18px] border border-ln">
              <div className="w-12 h-12 rounded-[16px] bg-sb border border-ln flex items-center justify-center text-t3 mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-[15px] font-bold text-tx mb-1">
                {copy.screens.rihla.allFlightsSheet.noResultsTitle}
              </h3>
              <p className="text-[12.5px] text-t3 max-w-[260px] mb-4">
                {copy.screens.rihla.allFlightsSheet.noResultsBody}
              </p>
              <Button variant="secondary" size="sm" onClick={onResetFilters}>
                {copy.screens.rihla.allFlightsSheet.resetFilters}
              </Button>
            </div>
          ) : (
            flights.map((flight) => (
              <FlightCompactRow
                key={flight.id}
                flight={flight}
                selected={selectedFlightId === flight.id}
                onSelect={() => onSelectFlight(flight.id)}
                onViewDetail={() => onViewDetail(flight)}
              />
            ))
          )}
        </div>
      </div>
    </BottomSheet>
  );
};
