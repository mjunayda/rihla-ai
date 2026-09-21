import React, { useState } from 'react';
import { ShieldAlert, Check } from 'lucide-react';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { ReportReason, ReportTargetType } from '@/types';
import { copy } from '@/copy';

export interface ReportSheetProps {
  isOpen: boolean;
  onClose: () => void;
  targetType: ReportTargetType;
  targetId?: string;
  targetTitle?: string;
  onSubmitReport: (reason: ReportReason, note?: string) => void;
}

const REPORT_REASONS: { id: ReportReason; label: string; description: string }[] = [
  {
    id: 'spam',
    label: copy.domain.reportSheet.reasons.spam,
    description: 'Commercial ads, bulk messaging, or promotional links',
  },
  {
    id: 'fake_profile',
    label: copy.domain.reportSheet.reasons.fake_profile,
    description: 'Impersonating another traveller, fraudulent credentials',
  },
  {
    id: 'safety_concern',
    label: copy.domain.reportSheet.reasons.safety_concern,
    description: 'Harassment, intimidation, or unsafe travel conduct',
  },
  {
    id: 'offensive_content',
    label: copy.domain.reportSheet.reasons.offensive_content,
    description: 'Hate speech, obscenity, or inappropriate photography',
  },
  {
    id: 'scam_fraud',
    label: copy.domain.reportSheet.reasons.scam_fraud,
    description: 'Payment extortion, fake bookings, or dishonest itinerary',
  },
  {
    id: 'other',
    label: copy.domain.reportSheet.reasons.other,
    description: 'Any other violation of Rihla community guidelines',
  },
];

export const ReportSheet: React.FC<ReportSheetProps> = ({
  isOpen,
  onClose,
  targetType,
  targetTitle,
  onSubmitReport,
}) => {
  const [selectedReason, setSelectedReason] = useState<ReportReason>('spam');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmitReport(selectedReason, note.trim() || undefined);
      setIsSubmitting(false);
      setNote('');
      onClose();
    }, 200);
  };

  const getTargetTypeLabel = () => {
    switch (targetType) {
      case 'post':
        return 'Post';
      case 'profile':
        return 'Profile';
      case 'trip':
        return 'Connected Trip';
      default:
        return 'Content';
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={`Report ${getTargetTypeLabel()}`}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Banner with Target Summary */}
        <div className="p-3 rounded-[14px] bg-sb border border-ln flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-er/15 text-er flex items-center justify-center flex-shrink-0 mt-0.5">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[13px] font-bold text-tx truncate">
              {targetTitle ? targetTitle : `Reporting ${getTargetTypeLabel()}`}
            </span>
            <span className="text-[11.5px] text-t3 leading-tight">
              {copy.domain.reportSheet.subtitle}
            </span>
          </div>
        </div>

        {/* Reason Radio List */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.domain.reportSheet.reasonLabel}
          </label>
          <div className="flex flex-col divide-y divide-ln bg-sf border border-ln rounded-[16px] overflow-hidden">
            {REPORT_REASONS.map((item) => {
              const isSelected = selectedReason === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedReason(item.id)}
                  className={`w-full flex items-start gap-3 p-3.5 text-start transition-colors cursor-pointer ${
                    isSelected ? 'bg-sb/80' : 'hover:bg-sb/40'
                  }`}
                >
                  {/* Custom Radio Dot */}
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                      isSelected
                        ? 'border-ia bg-ia text-white'
                        : 'border-ln bg-sf'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>

                  {/* Label & Description */}
                  <div className="flex flex-col min-w-0">
                    <span className={`text-[13.5px] font-bold ${isSelected ? 'text-tx' : 'text-t2'}`}>
                      {item.label}
                    </span>
                    <span className="text-[11.5px] text-t3 leading-tight mt-0.5">
                      {item.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Note Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="report-optional-note"
            className="text-[12px] font-bold text-t3 uppercase tracking-wider"
          >
            {copy.domain.reportSheet.noteLabel}
          </label>
          <textarea
            id="report-optional-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={copy.domain.reportSheet.notePlaceholder}
            rows={3}
            className="w-full bg-sb border border-ln rounded-[14px] p-3 text-[13.5px] text-tx placeholder:text-t3 focus:outline-none focus:border-ia focus:ring-2 focus:ring-ia/20 resize-none transition-all"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2">
          <Button
            type="button"
            variant="neutral"
            size="md"
            onClick={onClose}
            className="flex-1"
          >
            {copy.domain.reportSheet.cancelBtn}
          </Button>
          <Button
            type="submit"
            variant="danger"
            size="md"
            loading={isSubmitting}
            className="flex-1"
          >
            {copy.domain.reportSheet.submitBtn}
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
