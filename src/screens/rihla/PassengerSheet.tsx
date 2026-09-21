import React, { useState, useEffect, useRef } from 'react';
import {
  Camera,
  UserCheck,
  Edit3,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  User,
  ShieldCheck,
} from 'lucide-react';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Pill } from '@/components/ui/Pill';
import { Segmented } from '@/components/ui/Segmented';
import { Flight, PassengerData, PassengerFieldKey } from '@/types';
import { useBookingStore } from '@/store/bookingStore';
import { mockTravellers } from '@/mocks/travellers';
import { copy } from '@/copy';

export interface PassengerSheetProps {
  isOpen: boolean;
  onClose: () => void;
  flight: Flight | null;
}

type FillTab = 'scan' | 'saved' | 'manual';

export const PassengerSheet: React.FC<PassengerSheetProps> = ({
  isOpen,
  onClose,
  flight,
}) => {
  const {
    passengersData,
    activePassengerIndex,
    setActivePassengerIndex,
    updatePassengerField,
    applySavedTraveller,
    setIsScanScreenOpen,
    openReviewScreen,
    focusedFieldKey,
    setFocusedFieldKey,
    state,
  } = useBookingStore();

  const [activeTab, setActiveTab] = useState<FillTab>('manual');

  // Input refs for field focusing
  const fieldRefs: Record<PassengerFieldKey, React.RefObject<HTMLInputElement | null>> = {
    givenNames: useRef<HTMLInputElement>(null),
    surname: useRef<HTMLInputElement>(null),
    dateOfBirth: useRef<HTMLInputElement>(null),
    nationality: useRef<HTMLInputElement>(null),
    documentType: useRef<HTMLInputElement>(null),
    documentNumber: useRef<HTMLInputElement>(null),
    expiryDate: useRef<HTMLInputElement>(null),
    contactPhone: useRef<HTMLInputElement>(null),
    contactEmail: useRef<HTMLInputElement>(null),
  };

  const fallbackPax: PassengerData = {
    id: 'pax-fallback',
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
  };

  const currentPax: PassengerData =
    passengersData[activePassengerIndex] || passengersData[0] || fallbackPax;
  const isFirstPax = activePassengerIndex === 0;

  // Auto-focus field if opened from Review "Edit"
  useEffect(() => {
    if (isOpen && focusedFieldKey) {
      setActiveTab('manual');
      setTimeout(() => {
        const ref = fieldRefs[focusedFieldKey]?.current;
        if (ref) {
          ref.focus();
          ref.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
    }
  }, [isOpen, focusedFieldKey]);

  const handleTabChange = (tab: FillTab) => {
    if (tab === 'scan') {
      setIsScanScreenOpen(true);
    } else {
      setActiveTab(tab);
    }
  };

  const handleSelectTraveller = (travellerId: string) => {
    const traveller = mockTravellers.find((t) => t.id === travellerId);
    if (!traveller) return;

    applySavedTraveller(activePassengerIndex, traveller);
    // Switch to manual view so traveller details and flagged expiry are visible
    setActiveTab('manual');
  };

  const handleFieldChange = (field: PassengerFieldKey, val: string) => {
    updatePassengerField(activePassengerIndex, field, val);
  };

  const hasAnyLowConfidence =
    currentPax &&
    Object.values(currentPax.lowConfidenceFields).some((v) => v === true);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={copy.screens.rihla.passengerSheet.title}
      className="max-h-[86vh]"
    >
      <div className="flex flex-col gap-4 select-none pb-6">
        {/* Selected Flight Mini Summary Banner */}
        {flight && (
          <div className="p-3 rounded-[16px] bg-sb border border-ln flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-7 h-7 rounded-[8px] flex items-center justify-center text-white font-extrabold text-[11px] shadow-sm flex-shrink-0"
                style={{ background: flight.airline.gradient }}
              >
                {flight.airline.code}
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-bold text-tx truncate">
                    {flight.airline.name} {flight.outbound.flightNumber}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-ok flex-shrink-0" />
                </div>
                <span className="text-[11px] text-t3">
                  {flight.origin} → {flight.destination} · 2 Seats · Economy
                </span>
              </div>
            </div>

            <div className="text-end flex-shrink-0">
              <span className="font-mono text-[13px] font-extrabold text-tx tabular-nums">
                PKR {flight.totalPricePKR.toLocaleString()}
              </span>
              <div className="text-[10px] text-ok font-semibold">Locked</div>
            </div>
          </div>
        )}

        {/* Passenger Switcher: One Passenger at a Time (2 Adults) */}
        <div className="flex items-center justify-between p-1 bg-sb rounded-[14px] border border-ln">
          <button
            type="button"
            onClick={() => {
              setActivePassengerIndex(0);
              setFocusedFieldKey(null);
            }}
            className={`flex-1 py-2 px-3 rounded-[10px] text-[12.5px] font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activePassengerIndex === 0
                ? 'bg-sf text-tx shadow-sm border border-ln'
                : 'text-t3 hover:text-tx'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Passenger 1 (Lead)</span>
            {passengersData[0]?.surname ? (
              <span className="w-2 h-2 rounded-full bg-ok" />
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => {
              setActivePassengerIndex(1);
              setFocusedFieldKey(null);
            }}
            className={`flex-1 py-2 px-3 rounded-[10px] text-[12.5px] font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activePassengerIndex === 1
                ? 'bg-sf text-tx shadow-sm border border-ln'
                : 'text-t3 hover:text-tx'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Passenger 2</span>
            {passengersData[1]?.surname ? (
              <span className="w-2 h-2 rounded-full bg-ok" />
            ) : null}
          </button>
        </div>

        {/* Active Passenger Heading & Badge */}
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-extrabold text-tx">
              {activePassengerIndex === 0
                ? copy.screens.rihla.passengerSheet.pax1Title
                : copy.screens.rihla.passengerSheet.pax2Title}
            </span>
            <Pill variant="brand" className="text-[10px]">
              Adult
            </Pill>
          </div>
          {hasAnyLowConfidence && (
            <Pill variant="warning" icon={<AlertTriangle className="w-3 h-3 text-wn" />}>
              Needs Verification
            </Pill>
          )}
        </div>

        {/* Three Fill Tabs: Scan document / Saved traveller / Type it in */}
        <div className="grid grid-cols-3 gap-2">
          {/* Tab 1: Scan document */}
          <button
            type="button"
            onClick={() => handleTabChange('scan')}
            className={`py-2 px-2.5 rounded-[12px] border text-center flex flex-col items-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia active:scale-95 ${
              activeTab === 'scan'
                ? 'bg-ia/10 border-ia text-ia font-bold shadow-sm'
                : 'bg-sf border-ln text-t2 hover:border-ls'
            }`}
          >
            <Camera className="w-4 h-4 text-ia" />
            <span className="text-[11.5px] font-semibold leading-tight">
              {copy.screens.rihla.passengerSheet.tabScan}
            </span>
            <span className="text-[9px] font-bold text-aiq bg-aiq/15 px-1.5 rounded-full">
              {copy.screens.rihla.passengerSheet.scanFastBadge}
            </span>
          </button>

          {/* Tab 2: Saved traveller */}
          <button
            type="button"
            onClick={() => handleTabChange('saved')}
            className={`py-2 px-2.5 rounded-[12px] border text-center flex flex-col items-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia active:scale-95 ${
              activeTab === 'saved'
                ? 'bg-ia/10 border-ia text-ia font-bold shadow-sm'
                : 'bg-sf border-ln text-t2 hover:border-ls'
            }`}
          >
            <UserCheck className="w-4 h-4 text-ok" />
            <span className="text-[11.5px] font-semibold leading-tight">
              {copy.screens.rihla.passengerSheet.tabSaved}
            </span>
            <span className="text-[9px] font-bold text-ok bg-ok/15 px-1.5 rounded-full">
              {copy.screens.rihla.passengerSheet.savedBadge}
            </span>
          </button>

          {/* Tab 3: Type it in */}
          <button
            type="button"
            onClick={() => handleTabChange('manual')}
            className={`py-2 px-2.5 rounded-[12px] border text-center flex flex-col items-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia active:scale-95 ${
              activeTab === 'manual'
                ? 'bg-ia/10 border-ia text-ia font-bold shadow-sm'
                : 'bg-sf border-ln text-t2 hover:border-ls'
            }`}
          >
            <Edit3 className="w-4 h-4 text-tx" />
            <span className="text-[11.5px] font-semibold leading-tight">
              {copy.screens.rihla.passengerSheet.tabManual}
            </span>
            <span className="text-[9px] text-t3">Form</span>
          </button>
        </div>

        {/* TAB 2 CONTENT: Saved Travellers List */}
        {activeTab === 'saved' && (
          <div className="flex flex-col gap-2.5 animate-modal-pop">
            <span className="text-[12px] font-bold text-t2 uppercase tracking-wider">
              {copy.screens.rihla.passengerSheet.savedTravellersHeader}
            </span>

            {mockTravellers.map((traveller) => (
              <div
                key={traveller.id}
                onClick={() => handleSelectTraveller(traveller.id)}
                className="p-3 rounded-[14px] bg-sf border border-ln hover:border-ia flex items-center justify-between gap-3 cursor-pointer transition-all hover:bg-sb/50 active:scale-98"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-sb border border-ln flex items-center justify-center font-bold text-[12px] text-tx flex-shrink-0">
                    {traveller.givenNames.charAt(0)}
                    {traveller.surname.charAt(0)}
                  </div>
                  <div className="flex flex-col min-w-0 text-start">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-bold text-tx truncate">
                        {traveller.givenNames} {traveller.surname}
                      </span>
                      {traveller.isPrimary && (
                        <Pill variant="brand" className="text-[9px] px-1.5 py-0">
                          Primary
                        </Pill>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-t3 truncate">
                      {traveller.documentType} · {traveller.documentNumber} · EXP {traveller.expiryDate}
                    </span>
                  </div>
                </div>

                <Button variant="neutral" size="sm">
                  Select
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3 CONTENT: "Type it in" Full Input Form */}
        {activeTab === 'manual' && (
          <div className="flex flex-col gap-3.5 animate-modal-pop">
            {/* Low-confidence field alert warning if present */}
            {hasAnyLowConfidence && (
              <div className="p-3 rounded-[14px] bg-wn-bg border border-wn flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-wn flex-shrink-0 mt-0.5" />
                <div className="flex flex-col text-[12px] leading-snug">
                  <span className="font-bold text-tx">
                    {copy.screens.rihla.passengerSheet.flaggedWarningField}
                  </span>
                  <span className="text-t2 mt-0.5">
                    One or more document fields require visual confirmation against your original document. Editing any field clears its flag.
                  </span>
                </div>
              </div>
            )}

            {/* Document Type Selector (Passport vs CNIC) */}
            <div className="flex flex-col gap-1.5 text-start">
              <span className="text-[12.5px] font-semibold text-t2">
                {copy.screens.rihla.passengerSheet.docType}
              </span>
              <Segmented
                options={[
                  { value: 'Passport', label: 'Passport (International)' },
                  { value: 'CNIC', label: 'CNIC (Domestic)' },
                ]}
                value={currentPax.documentType}
                onChange={(val) => handleFieldChange('documentType', val)}
              />
            </div>

            {/* Document Number Input (with 0000 demo shortcut support) */}
            <div className="flex flex-col gap-1">
              <Input
                ref={fieldRefs.documentNumber}
                label={copy.screens.rihla.passengerSheet.docNumber}
                value={currentPax.documentNumber}
                onChange={(e) =>
                  handleFieldChange('documentNumber', e.target.value.toUpperCase())
                }
                placeholder={copy.screens.rihla.passengerSheet.docNumberPlaceholder}
                helperText={copy.screens.rihla.passengerSheet.docNumberHelper}
                className={
                  currentPax.lowConfidenceFields.documentNumber
                    ? 'border-wn focus:border-wn'
                    : ''
                }
                rightAdornment={
                  currentPax.lowConfidenceFields.documentNumber ? (
                    <Pill variant="warning" className="text-[10px]">
                      Check
                    </Pill>
                  ) : undefined
                }
              />
            </div>

            {/* Given Names & Surname */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                ref={fieldRefs.givenNames}
                label={copy.screens.rihla.passengerSheet.givenNames}
                value={currentPax.givenNames}
                onChange={(e) =>
                  handleFieldChange('givenNames', e.target.value.toUpperCase())
                }
                placeholder={copy.screens.rihla.passengerSheet.givenNamesPlaceholder}
                helperText={copy.screens.rihla.passengerSheet.givenNamesHelper}
                className={
                  currentPax.lowConfidenceFields.givenNames
                    ? 'border-wn focus:border-wn'
                    : ''
                }
                rightAdornment={
                  currentPax.lowConfidenceFields.givenNames ? (
                    <Pill variant="warning" className="text-[10px]">
                      Check
                    </Pill>
                  ) : undefined
                }
              />

              <Input
                ref={fieldRefs.surname}
                label={copy.screens.rihla.passengerSheet.surname}
                value={currentPax.surname}
                onChange={(e) =>
                  handleFieldChange('surname', e.target.value.toUpperCase())
                }
                placeholder={copy.screens.rihla.passengerSheet.surnamePlaceholder}
                className={
                  currentPax.lowConfidenceFields.surname
                    ? 'border-wn focus:border-wn'
                    : ''
                }
                rightAdornment={
                  currentPax.lowConfidenceFields.surname ? (
                    <Pill variant="warning" className="text-[10px]">
                      Check
                    </Pill>
                  ) : undefined
                }
              />
            </div>

            {/* Date of Birth & Expiry Date */}
            <div className="grid grid-cols-2 gap-3">
              <Input
                ref={fieldRefs.dateOfBirth}
                label={copy.screens.rihla.passengerSheet.dateOfBirth}
                value={currentPax.dateOfBirth}
                onChange={(e) =>
                  handleFieldChange('dateOfBirth', e.target.value.toUpperCase())
                }
                placeholder={copy.screens.rihla.passengerSheet.dateOfBirthPlaceholder}
                className={
                  currentPax.lowConfidenceFields.dateOfBirth
                    ? 'border-wn focus:border-wn'
                    : ''
                }
                rightAdornment={
                  currentPax.lowConfidenceFields.dateOfBirth ? (
                    <Pill variant="warning" className="text-[10px]">
                      Check
                    </Pill>
                  ) : undefined
                }
              />

              <Input
                ref={fieldRefs.expiryDate}
                label={copy.screens.rihla.passengerSheet.docExpiry}
                value={currentPax.expiryDate}
                onChange={(e) =>
                  handleFieldChange('expiryDate', e.target.value.toUpperCase())
                }
                placeholder={copy.screens.rihla.passengerSheet.docExpiryPlaceholder}
                className={
                  currentPax.lowConfidenceFields.expiryDate
                    ? 'border-wn focus:border-wn ring-1 ring-wn/30'
                    : ''
                }
                rightAdornment={
                  currentPax.lowConfidenceFields.expiryDate ? (
                    <Pill variant="warning" className="text-[10px]">
                      Check
                    </Pill>
                  ) : undefined
                }
              />
            </div>

            {/* Nationality */}
            <Input
              ref={fieldRefs.nationality}
              label={copy.screens.rihla.passengerSheet.nationality}
              value={currentPax.nationality}
              onChange={(e) =>
                handleFieldChange('nationality', e.target.value.toUpperCase())
              }
              placeholder={copy.screens.rihla.passengerSheet.nationalityPlaceholder}
              className={
                currentPax.lowConfidenceFields.nationality
                  ? 'border-wn focus:border-wn'
                  : ''
              }
              rightAdornment={
                currentPax.lowConfidenceFields.nationality ? (
                  <Pill variant="warning" className="text-[10px]">
                    Check
                  </Pill>
                ) : undefined
              }
            />

            {/* Contact Phone & Email (Lead Passenger 1) */}
            {isFirstPax && (
              <div className="mt-2 pt-3 border-t border-ln flex flex-col gap-3">
                <span className="text-[12.5px] font-bold text-tx flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-ok" />
                  {copy.screens.rihla.passengerSheet.contactSectionTitle}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input
                    ref={fieldRefs.contactPhone}
                    label={copy.screens.rihla.passengerSheet.contactPhone}
                    value={currentPax.contactPhone || ''}
                    onChange={(e) => handleFieldChange('contactPhone', e.target.value)}
                    placeholder={copy.screens.rihla.passengerSheet.contactPhonePlaceholder}
                    className={
                      currentPax.lowConfidenceFields.contactPhone
                        ? 'border-wn focus:border-wn'
                        : ''
                    }
                  />

                  <Input
                    ref={fieldRefs.contactEmail}
                    label={copy.screens.rihla.passengerSheet.contactEmail}
                    value={currentPax.contactEmail || ''}
                    onChange={(e) =>
                      handleFieldChange('contactEmail', e.target.value.toUpperCase())
                    }
                    placeholder={copy.screens.rihla.passengerSheet.contactEmailPlaceholder}
                    className={
                      currentPax.lowConfidenceFields.contactEmail
                        ? 'border-wn focus:border-wn'
                        : ''
                    }
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Bottom CTA Progression Controls */}
        <div className="flex flex-col gap-2 pt-3 mt-auto">
          {state === 'editing' && (
            <Button
              variant="secondary"
              size="lg"
              onClick={openReviewScreen}
              className="w-full flex items-center justify-center gap-2"
            >
              <span>Back to Confirmation Review</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}

          {activePassengerIndex === 0 ? (
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                setActivePassengerIndex(1);
                setFocusedFieldKey(null);
              }}
              className="w-full flex items-center justify-center gap-2"
            >
              <span>{copy.screens.rihla.passengerSheet.continueToPax2}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <div className="flex items-center gap-2.5">
              <Button
                variant="neutral"
                size="lg"
                onClick={() => {
                  setActivePassengerIndex(0);
                  setFocusedFieldKey(null);
                }}
                className="flex items-center justify-center gap-1.5 px-4"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>

              <Button
                variant="primary"
                size="lg"
                onClick={openReviewScreen}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <span>{copy.screens.rihla.passengerSheet.proceedToReview}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </BottomSheet>
  );
};
