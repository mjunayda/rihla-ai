import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Edit2,
  ShieldAlert,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { KVRow } from '@/components/ui/KVRow';
import { Pill } from '@/components/ui/Pill';
import { PassengerData, PassengerFieldKey } from '@/types';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';

export interface ConfirmationReviewScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FieldDefinition {
  key: PassengerFieldKey;
  label: string;
  getValue: (pax: PassengerData) => string;
}

const PAX_FIELDS: FieldDefinition[] = [
  {
    key: 'surname',
    label: 'SURNAME',
    getValue: (p) => p.surname ? p.surname.toUpperCase() : 'NOT PROVIDED',
  },
  {
    key: 'givenNames',
    label: 'GIVEN NAMES',
    getValue: (p) => p.givenNames ? p.givenNames.toUpperCase() : 'NOT PROVIDED',
  },
  {
    key: 'documentType',
    label: 'DOC TYPE',
    getValue: (p) => (p.documentType || 'Passport').toUpperCase(),
  },
  {
    key: 'documentNumber',
    label: 'DOC NUMBER',
    getValue: (p) => p.documentNumber ? p.documentNumber.toUpperCase() : 'NOT PROVIDED',
  },
  {
    key: 'expiryDate',
    label: 'EXPIRY DATE',
    getValue: (p) => p.expiryDate ? p.expiryDate.toUpperCase() : 'NOT PROVIDED',
  },
  {
    key: 'dateOfBirth',
    label: 'DATE OF BIRTH',
    getValue: (p) => p.dateOfBirth ? p.dateOfBirth.toUpperCase() : 'NOT PROVIDED',
  },
  {
    key: 'nationality',
    label: 'NATIONALITY',
    getValue: (p) => p.nationality ? p.nationality.toUpperCase() : 'PAKISTAN (PAK)',
  },
];

const LEAD_CONTACT_FIELDS: FieldDefinition[] = [
  {
    key: 'contactPhone',
    label: 'CONTACT PHONE',
    getValue: (p) => p.contactPhone ? p.contactPhone.toUpperCase() : '—',
  },
  {
    key: 'contactEmail',
    label: 'CONTACT EMAIL',
    getValue: (p) => p.contactEmail ? p.contactEmail.toUpperCase() : '—',
  },
];

export const ConfirmationReviewScreen: React.FC<ConfirmationReviewScreenProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    passengersData,
    selectedFlight,
    editPassengerFieldFromReview,
    confirmReviewAndReprice,
    state,
  } = useBookingStore();

  if (!isOpen && state !== 'awaiting_review') return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.screens.rihla.confirmationReview.title}
      className="fixed inset-0 z-40 bg-bg text-tx flex flex-col justify-between overflow-y-auto select-none animate-sheet-up"
      style={{
        paddingTop: 'max(16px, env(safe-area-inset-top))',
        paddingBottom: 'max(16px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Top Header / App Bar */}
      <div className="sticky top-0 z-30 bg-bg/95 backdrop-blur-md border-b border-ln px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to passenger sheet"
            className="w-8 h-8 rounded-full bg-sb border border-ln flex items-center justify-center text-t2 hover:text-tx transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ia"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex flex-col">
            <span className="text-[15px] font-extrabold text-tx leading-tight">
              {copy.screens.rihla.confirmationReview.title}
            </span>
            <span className="text-[11.5px] font-mono text-t3">
              {copy.screens.rihla.confirmationReview.subtitle}
            </span>
          </div>
        </div>

        {selectedFlight && (
          <Pill variant="ai" className="text-[10px] font-mono">
            {selectedFlight.airline.code} · {selectedFlight.passengers} PAX
          </Pill>
        )}
      </div>

      {/* Main Review Content Container */}
      <div className="p-4 sm:p-5 flex flex-col gap-4 max-w-[440px] mx-auto w-full">
        {/* Plain-Language Warning Alert Notice per SPEC §6 Flow E */}
        <div className="p-3.5 rounded-[16px] bg-wn-bg border border-wn flex items-start gap-3 shadow-sm">
          <ShieldAlert className="w-5 h-5 text-wn flex-shrink-0 mt-0.5" />
          <div className="flex flex-col text-start">
            <span className="text-[13px] font-extrabold text-tx">
              {copy.screens.rihla.confirmationReview.warningTitle}
            </span>
            <p className="text-[12px] text-t2 mt-1 leading-relaxed">
              {copy.screens.rihla.confirmationReview.warningBody}
            </p>
          </div>
        </div>

        {/* Passenger Cards */}
        {passengersData.map((pax, paxIndex) => {
          const isLead = paxIndex === 0;
          const allFields = isLead ? [...PAX_FIELDS, ...LEAD_CONTACT_FIELDS] : PAX_FIELDS;

          // Flagged fields FIRST ordering per prompt requirement
          const sortedFields = [...allFields].sort((a, b) => {
            const aFlagged = !!pax.lowConfidenceFields[a.key];
            const bFlagged = !!pax.lowConfidenceFields[b.key];
            if (aFlagged && !bFlagged) return -1;
            if (!aFlagged && bFlagged) return 1;
            return 0;
          });

          const hasFlags = Object.values(pax.lowConfidenceFields).some((v) => v === true);

          return (
            <div
              key={pax.id}
              className="p-4 rounded-[18px] bg-sf border border-ln flex flex-col gap-3 shadow-sm"
            >
              {/* Passenger Header */}
              <div className="flex items-center justify-between border-b border-ln/60 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-sb border border-ln flex items-center justify-center font-mono font-bold text-[11px] text-tx">
                    {paxIndex + 1}
                  </div>
                  <span className="text-[14px] font-bold text-tx">
                    {isLead
                      ? copy.screens.rihla.confirmationReview.pax1Header
                      : copy.screens.rihla.confirmationReview.pax2Header}
                  </span>
                </div>

                {hasFlags ? (
                  <Pill variant="warning" icon={<AlertTriangle className="w-3 h-3 text-wn" />}>
                    Check Required
                  </Pill>
                ) : (
                  <Pill variant="success" icon={<CheckCircle2 className="w-3 h-3 text-ok" />}>
                    Ready
                  </Pill>
                )}
              </div>

              {/* Passenger KVRows: Flagged FIRST with warning tint + Check pill */}
              <div className="flex flex-col gap-1.5">
                {sortedFields.map((field) => {
                  const isFlagged = !!pax.lowConfidenceFields[field.key];
                  const value = field.getValue(pax);

                  return (
                    <div
                      key={field.key}
                      onClick={() => editPassengerFieldFromReview(paxIndex, field.key)}
                      className="group cursor-pointer"
                    >
                      <KVRow
                        label={field.label}
                        value={value}
                        flagged={isFlagged}
                        flagLabel={copy.screens.rihla.confirmationReview.checkPill}
                        onFlagClick={() => editPassengerFieldFromReview(paxIndex, field.key)}
                        className="group-hover:border-ia transition-colors"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Section Edit CTA */}
              <button
                type="button"
                onClick={() => editPassengerFieldFromReview(paxIndex, 'givenNames')}
                className="mt-1 py-1.5 px-3 rounded-[9px] text-[12px] font-semibold text-ia hover:bg-ia/10 flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-98 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ia"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Passenger {paxIndex + 1} Information</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-md border-t border-ln p-4">
        <div className="max-w-[440px] mx-auto flex flex-col gap-2">
          <Button
            variant="primary"
            size="lg"
            onClick={confirmReviewAndReprice}
            className="w-full flex items-center justify-center gap-2 shadow-brand"
          >
            <span>{copy.screens.rihla.confirmationReview.looksRightCta}</span>
            <CheckCircle2 className="w-4 h-4" />
          </Button>

          <p className="text-center text-[11px] text-t3 font-mono">
            {copy.screens.rihla.confirmationReview.repricingNotice}
          </p>
        </div>
      </div>
    </div>
  );
};
