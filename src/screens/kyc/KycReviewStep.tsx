import React, { useState } from 'react';
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Edit3,
  Shield,
  ArrowRight,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { KVRow } from '@/components/ui/KVRow';
import { Pill } from '@/components/ui/Pill';
import { useKycStore } from '@/store/useKycStore';
import { copy } from '@/copy';

export const KycReviewStep: React.FC = () => {
  const {
    setStep,
    extractedData,
    updateExtractedData,
    setExpiryFlagged,
  } = useKycStore();

  const [isCheckModalOpen, setIsCheckModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);

  // Editable local state for the edit modal
  const [formData, setFormData] = useState({ ...extractedData });

  const handleOpenCheck = () => {
    setIsCheckModalOpen(true);
  };

  const handleConfirmCheck = () => {
    setExpiryFlagged(false);
    setIsCheckModalOpen(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    updateExtractedData(formData);
    setIsEditModalOpen(false);
  };

  const handleConfirmAll = () => {
    setStep('approved');
  };

  return (
    <div
      id="kyc-review-screen"
      className="min-h-screen bg-bg text-tx flex flex-col justify-between"
      style={{
        paddingTop: 'max(16px, env(safe-area-inset-top))',
        paddingBottom: 'max(24px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Top Header */}
      <div className="px-4 py-2 flex items-center justify-between border-b border-ln/60">
        <button
          type="button"
          onClick={() => setStep('explainer')}
          aria-label={copy.kyc.explainer.closeAria}
          className="w-8 h-8 rounded-full bg-sb border border-ln flex items-center justify-center text-t2 hover:text-tx hover:border-ls transition-colors cursor-pointer active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <span className="text-[15px] font-extrabold text-tx tracking-tight">
          {copy.kyc.review.title}
        </span>

        <Pill variant="brand" className="text-[10px] font-mono font-bold">
          STEP 3/3
        </Pill>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 px-4 py-4 flex flex-col gap-4 max-w-[390px] mx-auto w-full">
        {/* Title and subtitle */}
        <div className="flex flex-col gap-1">
          <h1 className="text-[18px] font-extrabold text-tx tracking-tight">
            {copy.kyc.review.title}
          </h1>
          <p className="text-[12.5px] text-t2 leading-relaxed">
            {copy.kyc.review.subtitle}
          </p>
        </div>

        {/* Flagged Fields Explainer Card */}
        {extractedData.expiryFlagged && (
          <div
            id="kyc-flagged-explainer-card"
            className="bg-wn-bg border border-wn/40 rounded-[16px] p-3.5 flex items-start gap-3 shadow-sm"
          >
            <AlertTriangle className="w-5 h-5 text-wn flex-shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="text-[12.5px] font-bold text-tx">
                OCR Confidence Flag
              </span>
              <p className="text-[12px] text-t2 leading-relaxed">
                {copy.kyc.review.flaggedNotice}
              </p>
            </div>
          </div>
        )}

        {/* KVRows List Container */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-bold text-t3 uppercase tracking-wider">
              {copy.kyc.review.fieldsTitle}
            </span>
            <span className="text-[11px] font-mono text-ok flex items-center gap-1">
              <Shield className="w-3 h-3" />
              ICAO 9303 Validated
            </span>
          </div>

          <div
            id="kyc-extracted-fields-list"
            className="bg-sf border border-ln rounded-[18px] p-2.5 flex flex-col gap-1.5 shadow-sm"
          >
            {/* SURNAME ASGHAR */}
            <KVRow
              label={copy.kyc.review.surname}
              value={extractedData.surname}
            />

            {/* GIVEN NAMES MUHAMMAD JUNAID */}
            <KVRow
              label={copy.kyc.review.givenNames}
              value={extractedData.givenNames}
            />

            {/* DOC AB1234567 */}
            <KVRow
              label={copy.kyc.review.docNumber}
              value={extractedData.docNumber}
            />

            {/* DOB 14/03/1992 */}
            <KVRow
              label={copy.kyc.review.dob}
              value={extractedData.dob}
            />

            {/* NATIONALITY PAK */}
            <KVRow
              label={copy.kyc.review.nationality}
              value={extractedData.nationality}
            />

            {/* EXPIRY 30/09/2028 (flagged + tappable "Check") */}
            <KVRow
              label={copy.kyc.review.expiry}
              value={extractedData.expiry}
              flagged={extractedData.expiryFlagged}
              flagLabel={copy.kyc.review.checkPill}
              onFlagClick={handleOpenCheck}
            />
          </div>
        </div>

        {/* Secure Document Purge Pre-note */}
        <div className="flex items-center gap-2 px-1 text-[11.5px] text-t3">
          <CheckCircle2 className="w-3.5 h-3.5 text-aiq flex-shrink-0" />
          <span>Biometric hash generated · Document photo slated for purge</span>
        </div>
      </div>

      {/* Bottom CTA Actions */}
      <div className="px-4 pt-2 flex items-center gap-3 max-w-[390px] mx-auto w-full">
        <Button
          id="kyc-edit-btn"
          variant="secondary"
          size="lg"
          onClick={() => {
            setFormData({ ...extractedData });
            setIsEditModalOpen(true);
          }}
          className="flex-1"
        >
          <Edit3 className="w-4 h-4 me-1.5" />
          {copy.kyc.review.editBtn}
        </Button>

        <Button
          id="kyc-confirm-btn"
          variant="primary"
          size="lg"
          onClick={handleConfirmAll}
          className="flex-[2] shadow-brand"
        >
          <span>{copy.kyc.review.confirmBtn}</span>
          <ArrowRight className="w-4 h-4 ms-2" />
        </Button>
      </div>

      {/* 1. Modal: Check Flagged Expiry Date */}
      {isCheckModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-modal-pop"
        >
          <div className="bg-sf border border-ln rounded-[20px] p-5 w-full max-w-[340px] flex flex-col gap-4 shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 text-wn">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-[15px] font-bold text-tx">
                  {copy.kyc.review.checkModalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCheckModalOpen(false)}
                className="w-7 h-7 rounded-full bg-sb flex items-center justify-center text-t2 hover:text-tx cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[13px] text-t2 leading-relaxed">
              {copy.kyc.review.checkModalBody}
            </p>

            <div className="p-3 bg-sb rounded-[12px] border border-ln flex items-center justify-between font-mono">
              <span className="text-[11px] text-t3">EXTRACTED EXPIRY</span>
              <span className="text-[14px] font-extrabold text-tx">{extractedData.expiry}</span>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <Button
                id="kyc-check-confirm-btn"
                variant="primary"
                size="md"
                onClick={handleConfirmCheck}
                className="w-full"
              >
                <CheckCircle2 className="w-4 h-4 me-2" />
                {copy.kyc.review.checkModalAccept}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsCheckModalOpen(false);
                  setFormData({ ...extractedData });
                  setIsEditModalOpen(true);
                }}
                className="w-full text-t2"
              >
                {copy.kyc.review.checkModalEdit}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Modal: Full Edit Extracted Details */}
      {isEditModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-modal-pop"
        >
          <div className="bg-sf border border-ln rounded-[20px] p-5 w-full max-w-[360px] flex flex-col gap-4 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-ia" />
                <h3 className="text-[15px] font-bold text-tx">
                  {copy.kyc.review.editModalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="w-7 h-7 rounded-full bg-sb flex items-center justify-center text-t2 hover:text-tx cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="flex flex-col gap-3">
              {/* SURNAME */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-t3 uppercase">Surname</label>
                <input
                  type="text"
                  value={formData.surname}
                  onChange={(e) => setFormData({ ...formData, surname: e.target.value.toUpperCase() })}
                  className="h-11 px-3 rounded-[12px] bg-sb border border-ln text-tx font-mono text-[13px] focus:outline-none focus:border-ia"
                  required
                />
              </div>

              {/* GIVEN NAMES */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-t3 uppercase">Given Names</label>
                <input
                  type="text"
                  value={formData.givenNames}
                  onChange={(e) => setFormData({ ...formData, givenNames: e.target.value.toUpperCase() })}
                  className="h-11 px-3 rounded-[12px] bg-sb border border-ln text-tx font-mono text-[13px] focus:outline-none focus:border-ia"
                  required
                />
              </div>

              {/* DOC NUMBER */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-t3 uppercase">Doc Number</label>
                <input
                  type="text"
                  value={formData.docNumber}
                  onChange={(e) => setFormData({ ...formData, docNumber: e.target.value.toUpperCase() })}
                  className="h-11 px-3 rounded-[12px] bg-sb border border-ln text-tx font-mono text-[13px] focus:outline-none focus:border-ia"
                  required
                />
              </div>

              {/* DOB */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-t3 uppercase">Date of Birth</label>
                <input
                  type="text"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="h-11 px-3 rounded-[12px] bg-sb border border-ln text-tx font-mono text-[13px] focus:outline-none focus:border-ia"
                  required
                />
              </div>

              {/* EXPIRY */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-t3 uppercase">Expiry Date</label>
                <input
                  type="text"
                  value={formData.expiry}
                  onChange={(e) => setFormData({ ...formData, expiry: e.target.value, expiryFlagged: false })}
                  className="h-11 px-3 rounded-[12px] bg-sb border border-ln text-tx font-mono text-[13px] focus:outline-none focus:border-ia"
                  required
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Button
                  type="button"
                  variant="neutral"
                  size="md"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1"
                >
                  {copy.kyc.review.cancel}
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="flex-1"
                >
                  {copy.kyc.review.saveChanges}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
