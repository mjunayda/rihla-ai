import React from 'react';
import { RotateCcw } from 'lucide-react';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { FilterChip } from '@/components/ui/FilterChip';
import { Toggle } from '@/components/ui/Toggle';
import { Button } from '@/components/ui/Button';
import {
  FlightFilters,
  defaultFlightFilters,
  StopsFilter,
  TimeBandFilter,
  BaggageFilter,
  SortOption,
  getActiveFilterCount,
} from './filterUtils';
import { copy } from '@/copy';

export interface FiltersSheetProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FlightFilters;
  onFiltersChange: (filters: FlightFilters) => void;
  matchingCount: number;
}

export const FiltersSheet: React.FC<FiltersSheetProps> = ({
  isOpen,
  onClose,
  filters,
  onFiltersChange,
  matchingCount,
}) => {
  const activeCount = getActiveFilterCount(filters);

  const handleReset = () => {
    onFiltersChange(defaultFlightFilters);
  };

  const updateField = <K extends keyof FlightFilters>(key: K, value: FlightFilters[K]) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={copy.screens.rihla.filters.title}
      className="max-h-[86vh]"
    >
      <div className="flex flex-col gap-5 select-none">
        {/* Reset Row */}
        <div className="flex items-center justify-between pb-1 border-b border-ln">
          <span className="text-[12px] text-t3 font-medium">
            {activeCount > 0 ? `${activeCount} filter(s) active` : 'No filters applied'}
          </span>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-[12px] font-bold text-ia hover:underline cursor-pointer focus-visible:outline-none"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{copy.screens.rihla.filters.resetAll}</span>
            </button>
          )}
        </div>

        {/* 1. Stops Filter */}
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-bold text-tx">
            {copy.screens.rihla.filters.stopsTitle}
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            <FilterChip
              selected={filters.stops === 'any'}
              onClick={() => updateField('stops', 'any' as StopsFilter)}
            >
              {copy.screens.rihla.filters.stopsAny}
            </FilterChip>
            <FilterChip
              selected={filters.stops === 'nonstop'}
              onClick={() => updateField('stops', 'nonstop' as StopsFilter)}
            >
              {copy.screens.rihla.filters.stopsNonstop}
            </FilterChip>
            <FilterChip
              selected={filters.stops === '1plus'}
              onClick={() => updateField('stops', '1plus' as StopsFilter)}
            >
              {copy.screens.rihla.filters.stops1Plus}
            </FilterChip>
          </div>
        </div>

        {/* 2. Sort By */}
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-bold text-tx">
            {copy.screens.rihla.filters.sortTitle}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <FilterChip
              selected={filters.sortBy === 'price_asc'}
              onClick={() => updateField('sortBy', 'price_asc' as SortOption)}
              className="justify-center"
            >
              {copy.screens.rihla.filters.sortPriceAsc}
            </FilterChip>
            <FilterChip
              selected={filters.sortBy === 'price_desc'}
              onClick={() => updateField('sortBy', 'price_desc' as SortOption)}
              className="justify-center"
            >
              {copy.screens.rihla.filters.sortPriceDesc}
            </FilterChip>
            <FilterChip
              selected={filters.sortBy === 'duration_asc'}
              onClick={() => updateField('sortBy', 'duration_asc' as SortOption)}
              className="justify-center"
            >
              {copy.screens.rihla.filters.sortDurationAsc}
            </FilterChip>
            <FilterChip
              selected={filters.sortBy === 'departure_asc'}
              onClick={() => updateField('sortBy', 'departure_asc' as SortOption)}
              className="justify-center"
            >
              {copy.screens.rihla.filters.sortDepartureAsc}
            </FilterChip>
          </div>
        </div>

        {/* 3. Departure Time Bands */}
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-bold text-tx">
            {copy.screens.rihla.filters.timeBandsTitle}
          </span>
          <div className="flex flex-col gap-1.5">
            <FilterChip
              selected={filters.timeBand === 'any'}
              onClick={() => updateField('timeBand', 'any' as TimeBandFilter)}
              className="justify-start w-full"
            >
              {copy.screens.rihla.filters.timeAny}
            </FilterChip>
            <FilterChip
              selected={filters.timeBand === 'early'}
              onClick={() => updateField('timeBand', 'early' as TimeBandFilter)}
              className="justify-start w-full"
            >
              {copy.screens.rihla.filters.timeEarly}
            </FilterChip>
            <FilterChip
              selected={filters.timeBand === 'morning'}
              onClick={() => updateField('timeBand', 'morning' as TimeBandFilter)}
              className="justify-start w-full"
            >
              {copy.screens.rihla.filters.timeMorning}
            </FilterChip>
            <FilterChip
              selected={filters.timeBand === 'afternoon'}
              onClick={() => updateField('timeBand', 'afternoon' as TimeBandFilter)}
              className="justify-start w-full"
            >
              {copy.screens.rihla.filters.timeAfternoon}
            </FilterChip>
            <FilterChip
              selected={filters.timeBand === 'evening'}
              onClick={() => updateField('timeBand', 'evening' as TimeBandFilter)}
              className="justify-start w-full"
            >
              {copy.screens.rihla.filters.timeEvening}
            </FilterChip>
          </div>
        </div>

        {/* 4. Baggage Allowance */}
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-bold text-tx">
            {copy.screens.rihla.filters.baggageTitle}
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            <FilterChip
              selected={filters.baggage === 'any'}
              onClick={() => updateField('baggage', 'any' as BaggageFilter)}
            >
              {copy.screens.rihla.filters.baggageAny}
            </FilterChip>
            <FilterChip
              selected={filters.baggage === 'checked'}
              onClick={() => updateField('baggage', 'checked' as BaggageFilter)}
            >
              {copy.screens.rihla.filters.baggageChecked}
            </FilterChip>
            <FilterChip
              selected={filters.baggage === 'hand-only'}
              onClick={() => updateField('baggage', 'hand-only' as BaggageFilter)}
            >
              {copy.screens.rihla.filters.baggageHandOnly}
            </FilterChip>
          </div>
        </div>

        {/* 5. Refundable Only Toggle */}
        <div className="flex items-center justify-between p-3 rounded-[14px] bg-sb border border-ln">
          <div className="flex flex-col">
            <span className="text-[13.5px] font-bold text-tx">
              {copy.screens.rihla.filters.refundableTitle}
            </span>
            <span className="text-[11.5px] text-t3">
              {copy.screens.rihla.filters.refundableOnly}
            </span>
          </div>
          <Toggle
            checked={filters.refundableOnly}
            onChange={(checked) => updateField('refundableOnly', checked)}
            id="filter-toggle-refundable"
          />
        </div>

        {/* Bottom Apply CTA */}
        <div className="pt-2">
          <Button
            variant="primary"
            size="lg"
            onClick={onClose}
            className="w-full shadow-brand"
          >
            {copy.screens.rihla.filters.showFlights.replace(
              '{count}',
              matchingCount.toString()
            )}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
};
