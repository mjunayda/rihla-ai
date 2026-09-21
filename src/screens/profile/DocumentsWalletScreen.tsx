import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Trash2, Plus, Camera, CheckCircle, AlertTriangle } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { Modal } from '@/components/ui/Modal';
import { ScanFrame } from '@/components/domain/ScanFrame';
import { useTravellerStore } from '@/store/useTravellerStore';
import { SavedTraveller } from '@/types';
import { copy } from '@/copy';

export const DocumentsWalletScreen: React.FC = () => {
  const navigate = useNavigate();
  const { travellers, addTraveller, deleteTraveller } = useTravellerStore();

  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [travellerToDelete, setTravellerToDelete] = useState<SavedTraveller | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleSimulateScanCapture = () => {
    setIsCapturing(true);
    setTimeout(() => {
      // Mock newly extracted traveller
      const newId = `trav-${Date.now()}`;
      const newTraveller: SavedTraveller = {
        id: newId,
        isPrimary: false,
        givenNames: 'TARIQ MEHMOOD',
        surname: 'ASGHAR',
        documentType: 'Passport',
        documentNumber: 'PK9284719',
        dateOfBirth: '18/11/1965',
        nationality: 'PAKISTAN (PAK)',
        issuingCountry: 'PAKISTAN (PAK)',
        expiryDate: '15/08/2033',
        gender: 'M',
        fieldConfidence: {
          givenNames: 'high',
          surname: 'high',
          documentNumber: 'high',
          dateOfBirth: 'high',
          nationality: 'high',
          expiryDate: 'high',
        },
      };

      addTraveller(newTraveller);
      setIsCapturing(false);
      setIsScanModalOpen(false);
      showToast(copy.screens.profile.documents.toastAdded);
    }, 1500);
  };

  const handleDeleteConfirm = () => {
    if (travellerToDelete) {
      deleteTraveller(travellerToDelete.id);
      setTravellerToDelete(null);
      showToast(copy.screens.profile.documents.toastDeleted);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-bg h-full min-h-screen">
      <AppBar
        title={copy.screens.profile.documents.title}
        subtitle={copy.screens.profile.documents.subtitle}
        showBack={true}
        onBack={() => navigate(-1)}
      />

      {/* Floating toast */}
      {toastMessage && (
        <div className="fixed top-4 start-1/2 -translate-x-1/2 z-50 bg-tx text-bg text-[12.5px] font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-ln animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="w-4 h-4 text-ok" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* Security & Enclave Notice Card */}
        <div className="w-full bg-sf border border-ln rounded-[18px] p-4 flex items-center gap-3.5 shadow-sm">
          <div className="w-10 h-10 rounded-[12px] bg-aiq/15 text-aiq flex items-center justify-center flex-shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-bold text-tx">
                Hardware Enclave Protected
              </span>
              <Pill variant="brand" className="text-[9.5px] font-bold">
                AES-256
              </Pill>
            </div>
            <p className="text-[11.5px] text-t3 leading-tight mt-0.5">
              {copy.screens.profile.documents.lockNote}
            </p>
          </div>
        </div>

        {/* Action Header */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            Saved Travellers ({travellers.length})
          </span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsScanModalOpen(true)}
            className="text-[12px] h-8 px-3"
          >
            <Plus className="w-3.5 h-3.5 me-1" />
            {copy.screens.profile.documents.addScanButton}
          </Button>
        </div>

        {/* Travellers List */}
        <div className="flex flex-col gap-3">
          {travellers.map((traveller) => {
            const last4 = traveller.documentNumber.slice(-4);
            const fullName = `${traveller.givenNames} ${traveller.surname}`.trim();
            return (
              <div
                key={traveller.id}
                className="w-full bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3 shadow-sm hover:border-ia/40 transition-colors"
              >
                {/* Header: Name + Document Type */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-extrabold text-tx tracking-wide">
                        {fullName}
                      </span>
                      {traveller.isPrimary && (
                        <Pill variant="brand" className="text-[9.5px] font-bold">
                          PRIMARY
                        </Pill>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[12px] font-semibold text-t2">
                        {traveller.documentType}
                      </span>
                      <span className="text-t3">·</span>
                      <span className="text-[12px] font-mono text-t3">
                        {traveller.nationality}
                      </span>
                    </div>
                  </div>

                  {/* Delete Button */}
                  {!traveller.isPrimary && (
                    <button
                      onClick={() => setTravellerToDelete(traveller)}
                      className="w-8 h-8 rounded-full bg-sb text-t3 hover:text-er hover:bg-er/10 transition-colors flex items-center justify-center"
                      aria-label="Delete document"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Document details row: Masked number & Expiry */}
                <div className="flex items-center justify-between p-2.5 rounded-[12px] bg-sb border border-ln">
                  <div className="flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-ia flex-shrink-0" />
                    <span className="text-[12px] text-t3 font-medium">Doc No:</span>
                    <span className="font-mono font-bold text-[13px] text-tx tracking-wider tabular-nums">
                      •••• •••• {last4}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono">
                    <span className="text-t3">Exp:</span>
                    <span className="font-bold text-tx">{traveller.expiryDate}</span>
                  </div>
                </div>

                {/* Footer security lock badge */}
                <div className="flex items-center justify-between text-[11px] text-t3 pt-0.5">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-ok" />
                    <span>Verified biometric credential</span>
                  </div>
                  <span className="font-mono text-[10px] text-t3 uppercase">
                    Hardware Keystore
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA to add scan */}
        <Button
          variant="primary"
          size="lg"
          onClick={() => setIsScanModalOpen(true)}
          className="mt-2 text-[14px] font-bold"
        >
          <Camera className="w-4 h-4 me-2" />
          {copy.screens.profile.documents.addScanButton}
        </Button>
      </div>

      {/* Add Document Scan Modal */}
      <Modal
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
        title={copy.screens.profile.documents.scanModalTitle}
      >
        <div className="flex flex-col gap-4">
          <p className="text-[12.5px] text-t3">
            {copy.screens.profile.documents.scanModalSubtitle}
          </p>

          <ScanFrame
            isScanning={true}
            statusLabel={isCapturing ? 'Extracting MRZ...' : 'In Focus · Ready'}
            documentType="PASSPORT · ISLAMIC REPUBLIC OF PAKISTAN"
          />

          <div className="flex flex-col gap-2 pt-2">
            <Button
              variant="primary"
              size="md"
              disabled={isCapturing}
              onClick={handleSimulateScanCapture}
            >
              {isCapturing ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {copy.screens.profile.documents.capturingState}
                </span>
              ) : (
                <>
                  <Camera className="w-4 h-4 me-2" />
                  {copy.screens.profile.documents.captureButton}
                </>
              )}
            </Button>
            <Button
              variant="neutral"
              size="md"
              onClick={() => setIsScanModalOpen(false)}
            >
              {copy.screens.profile.documents.cancel}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!travellerToDelete}
        onClose={() => setTravellerToDelete(null)}
        title={copy.screens.profile.documents.deleteDialogTitle}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 p-3 rounded-[12px] bg-er/10 border border-er/20 text-er">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <p className="text-[12.5px] font-medium leading-snug">
              {copy.screens.profile.documents.deleteDialogBody}
            </p>
          </div>

          {travellerToDelete && (
            <div className="p-3 bg-sb rounded-[12px] text-[13px] font-bold text-tx">
              {travellerToDelete.givenNames} {travellerToDelete.surname} (•••• {travellerToDelete.documentNumber.slice(-4)})
            </div>
          )}

          <div className="flex items-center gap-2 pt-2">
            <Button
              variant="neutral"
              size="md"
              className="flex-1"
              onClick={() => setTravellerToDelete(null)}
            >
              {copy.screens.profile.documents.cancel}
            </Button>
            <Button
              variant="danger"
              size="md"
              className="flex-1"
              onClick={handleDeleteConfirm}
            >
              {copy.screens.profile.documents.confirmDelete}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
