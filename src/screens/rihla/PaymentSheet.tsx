import React, { useState } from 'react';
import {
  CreditCard,
  Building2,
  Smartphone,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { useBookingStore } from '@/store/bookingStore';
import { copy } from '@/copy';


export interface PaymentSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentSheet: React.FC<PaymentSheetProps> = ({ isOpen, onClose }) => {
  const {
    selectedFlight,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    startIssuing,
  } = useBookingStore();

  const [copiedRef, setCopiedRef] = useState(false);
  const [newCardNumber, setNewCardNumber] = useState('4214 8400 9200 4242');
  const [newCardExpiry, setNewCardExpiry] = useState('09/29');
  const [newCardCvv, setNewCardCvv] = useState('849');
  const [newCardName, setNewCardName] = useState('MUHAMMAD JUNAID ASGHAR');
  const [jazzCashPhone, setJazzCashPhone] = useState('+92 300 8472910');
  const [easypaisaPhone, setEasypaisaPhone] = useState('+92 300 8472910');

  const c = copy.screens.rihla.payment;
  const price = selectedFlight?.totalPricePKR || 164500;
  const formattedPrice = price.toLocaleString();

  const handleCopyReference = (refText: string) => {
    navigator.clipboard.writeText(refText);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handlePay = () => {
    startIssuing();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={c.title}
      className="bg-sf"
    >
      <div className="flex flex-col gap-4 pb-6">
        {/* Total Price Banner */}
        <div className="flex items-center justify-between p-3.5 rounded-[16px] bg-sb border border-ln">
          <div className="flex flex-col">
            <span className="text-[11.5px] text-t3 font-medium">{c.totalDue}</span>
            <span className="text-[13px] text-t2 font-bold">Emirates · KHI → JED</span>
          </div>
          <div className="text-end">
            <span className="font-mono text-[20px] font-extrabold text-tx tabular-nums">
              Rs {formattedPrice}
            </span>
          </div>
        </div>

        {/* Payment Methods Selection */}
        <div className="flex flex-col gap-2.5">
          {/* 1. Google Pay (Default, Brand-Styled) */}
          <div
            onClick={() => setSelectedPaymentMethod('google_pay')}
            className={`p-4 rounded-[18px] border transition-all cursor-pointer select-none relative ${
              selectedPaymentMethod === 'google_pay'
                ? 'bg-sf border-ia ring-2 ring-ia/20 shadow-sm'
                : 'bg-sb/60 border-ln hover:border-ls'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Brand-styled Google Pay tile */}
                <div className="w-10 h-10 rounded-[12px] bg-tx text-sf flex items-center justify-center font-bold text-[14px] shadow-sm">
                  <span className="font-bold tracking-tight">G<span className="text-ia">P</span><span className="text-er">a</span><span className="text-ok">y</span></span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[14px] font-bold text-tx">
                      {c.methods.googlePay.title}
                    </span>
                    <Pill variant="brand" className="text-[9px] px-1.5 py-0">
                      {c.methods.googlePay.badge}
                    </Pill>
                  </div>
                  <p className="text-[11.5px] text-t3 mt-0.5">
                    {c.methods.googlePay.caption}
                  </p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  selectedPaymentMethod === 'google_pay'
                    ? 'border-ia bg-ia text-white'
                    : 'border-ls bg-sf'
                }`}
              >
                {selectedPaymentMethod === 'google_pay' && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                )}
              </div>
            </div>
          </div>

          {/* 2. Saved Card */}
          <div
            onClick={() => setSelectedPaymentMethod('saved_card')}
            className={`p-3.5 rounded-[18px] border transition-all cursor-pointer select-none ${
              selectedPaymentMethod === 'saved_card'
                ? 'bg-sf border-ia ring-2 ring-ia/20 shadow-sm'
                : 'bg-sb/60 border-ln hover:border-ls'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-ia/10 border border-ia/20 text-ia flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[13.5px] font-bold text-tx">
                    {c.methods.savedCard.title}
                  </span>
                  <p className="font-mono text-[12px] text-t2 font-medium tracking-wide">
                    {c.methods.savedCard.cardNumber}
                  </p>
                  <p className="text-[10.5px] text-t3">
                    {c.methods.savedCard.holder} · {c.methods.savedCard.expiry}
                  </p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  selectedPaymentMethod === 'saved_card'
                    ? 'border-ia bg-ia text-white'
                    : 'border-ls bg-sf'
                }`}
              >
                {selectedPaymentMethod === 'saved_card' && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                )}
              </div>
            </div>
          </div>

          {/* 3. New Card (Mono Inputs) */}
          <div
            onClick={() => setSelectedPaymentMethod('new_card')}
            className={`p-3.5 rounded-[18px] border transition-all select-none ${
              selectedPaymentMethod === 'new_card'
                ? 'bg-sf border-ia ring-2 ring-ia/20 shadow-sm'
                : 'bg-sb/60 border-ln hover:border-ls cursor-pointer'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-sb border border-ln flex items-center justify-center text-t2">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[13.5px] font-bold text-tx">
                    {c.methods.newCard.title}
                  </span>
                  <p className="text-[11px] text-t3">{c.methods.newCard.caption}</p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  selectedPaymentMethod === 'new_card'
                    ? 'border-ia bg-ia text-white'
                    : 'border-ls bg-sf'
                }`}
              >
                {selectedPaymentMethod === 'new_card' && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                )}
              </div>
            </div>

            {/* Mono inputs for New Card when selected */}
            {selectedPaymentMethod === 'new_card' && (
              <div
                className="mt-3.5 pt-3 border-t border-ln flex flex-col gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  <label className="block text-[11px] font-semibold text-t3 uppercase tracking-wider mb-1">
                    {c.methods.newCard.numberLabel}
                  </label>
                  <input
                    type="text"
                    value={newCardNumber}
                    onChange={(e) => setNewCardNumber(e.target.value)}
                    placeholder={c.methods.newCard.numberPlaceholder}
                    className="w-full h-11 px-3.5 rounded-[12px] bg-sb border border-ln font-mono text-[13px] text-tx tracking-wider focus:outline-none focus:border-ia focus:ring-1 focus:ring-ia"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-t3 uppercase tracking-wider mb-1">
                      {c.methods.newCard.expiryLabel}
                    </label>
                    <input
                      type="text"
                      value={newCardExpiry}
                      onChange={(e) => setNewCardExpiry(e.target.value)}
                      placeholder={c.methods.newCard.expiryPlaceholder}
                      className="w-full h-11 px-3.5 rounded-[12px] bg-sb border border-ln font-mono text-[13px] text-tx tracking-wider focus:outline-none focus:border-ia focus:ring-1 focus:ring-ia"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-t3 uppercase tracking-wider mb-1">
                      {c.methods.newCard.cvvLabel}
                    </label>
                    <input
                      type="password"
                      maxLength={4}
                      value={newCardCvv}
                      onChange={(e) => setNewCardCvv(e.target.value)}
                      placeholder={c.methods.newCard.cvvPlaceholder}
                      className="w-full h-11 px-3.5 rounded-[12px] bg-sb border border-ln font-mono text-[13px] text-tx tracking-widest focus:outline-none focus:border-ia focus:ring-1 focus:ring-ia"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-t3 uppercase tracking-wider mb-1">
                    {c.methods.newCard.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={newCardName}
                    onChange={(e) => setNewCardName(e.target.value.toUpperCase())}
                    placeholder={c.methods.newCard.namePlaceholder}
                    className="w-full h-11 px-3.5 rounded-[12px] bg-sb border border-ln font-mono text-[13px] text-tx uppercase tracking-wider focus:outline-none focus:border-ia focus:ring-1 focus:ring-ia"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 4. JazzCash */}
          <div
            onClick={() => setSelectedPaymentMethod('jazzcash')}
            className={`p-4 rounded-[18px] border transition-all select-none ${
              selectedPaymentMethod === 'jazzcash'
                ? 'bg-sf border-ia ring-2 ring-ia/20 shadow-sm'
                : 'bg-sb/60 border-ln hover:border-ls cursor-pointer'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-brand-jazzcash/10 border border-brand-jazzcash/30 flex items-center justify-center font-bold text-brand-jazzcash text-[13px]">
                  JC
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13.5px] font-bold text-tx">
                      {c.methods.jazzcash.title}
                    </span>
                    <Pill variant="neutral" className="text-[9px] px-1.5 py-0">
                      {c.methods.jazzcash.badge}
                    </Pill>
                  </div>
                  <p className="text-[11px] text-t3">{c.methods.jazzcash.caption}</p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  selectedPaymentMethod === 'jazzcash'
                    ? 'border-ia bg-ia text-white'
                    : 'border-ls bg-sf'
                }`}
              >
                {selectedPaymentMethod === 'jazzcash' && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                )}
              </div>
            </div>

            {selectedPaymentMethod === 'jazzcash' && (
              <div
                className="mt-3.5 pt-3 border-t border-ln flex flex-col gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                <label className="block text-[11px] font-semibold text-t3 uppercase tracking-wider">
                  {c.methods.jazzcash.phoneLabel}
                </label>
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-t3" />
                  <input
                    type="text"
                    value={jazzCashPhone}
                    onChange={(e) => setJazzCashPhone(e.target.value)}
                    placeholder={c.methods.jazzcash.phonePlaceholder}
                    className="flex-1 h-10 px-3 rounded-[10px] bg-sb border border-ln font-mono text-[13px] text-tx focus:outline-none focus:border-ia"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 5. Easypaisa */}
          <div
            onClick={() => setSelectedPaymentMethod('easypaisa')}
            className={`p-4 rounded-[18px] border transition-all select-none ${
              selectedPaymentMethod === 'easypaisa'
                ? 'bg-sf border-ia ring-2 ring-ia/20 shadow-sm'
                : 'bg-sb/60 border-ln hover:border-ls cursor-pointer'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-brand-easypaisa/10 border border-brand-easypaisa/30 flex items-center justify-center font-bold text-brand-easypaisa text-[13px]">
                  EP
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13.5px] font-bold text-tx">
                      {c.methods.easypaisa.title}
                    </span>
                    <Pill variant="neutral" className="text-[9px] px-1.5 py-0">
                      {c.methods.easypaisa.badge}
                    </Pill>
                  </div>
                  <p className="text-[11px] text-t3">{c.methods.easypaisa.caption}</p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  selectedPaymentMethod === 'easypaisa'
                    ? 'border-ia bg-ia text-white'
                    : 'border-ls bg-sf'
                }`}
              >
                {selectedPaymentMethod === 'easypaisa' && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                )}
              </div>
            </div>

            {selectedPaymentMethod === 'easypaisa' && (
              <div
                className="mt-3.5 pt-3 border-t border-ln flex flex-col gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                <label className="block text-[11px] font-semibold text-t3 uppercase tracking-wider">
                  {c.methods.easypaisa.phoneLabel}
                </label>
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-t3" />
                  <input
                    type="text"
                    value={easypaisaPhone}
                    onChange={(e) => setEasypaisaPhone(e.target.value)}
                    placeholder={c.methods.easypaisa.phonePlaceholder}
                    className="flex-1 h-10 px-3 rounded-[10px] bg-sb border border-ln font-mono text-[13px] text-tx focus:outline-none focus:border-ia"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 6. Bank Transfer (Shows Reference Number) */}
          <div
            onClick={() => setSelectedPaymentMethod('bank_transfer')}
            className={`p-3.5 rounded-[18px] border transition-all select-none ${
              selectedPaymentMethod === 'bank_transfer'
                ? 'bg-sf border-ia ring-2 ring-ia/20 shadow-sm'
                : 'bg-sb/60 border-ln hover:border-ls cursor-pointer'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-sb border border-ln flex items-center justify-center text-t2">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[13.5px] font-bold text-tx">
                    {c.methods.bankTransfer.title}
                  </span>
                  <p className="text-[11px] text-t3">{c.methods.bankTransfer.caption}</p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  selectedPaymentMethod === 'bank_transfer'
                    ? 'border-ia bg-ia text-white'
                    : 'border-ls bg-sf'
                }`}
              >
                {selectedPaymentMethod === 'bank_transfer' && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                )}
              </div>
            </div>

            {/* Bank Transfer Reference Details */}
            {selectedPaymentMethod === 'bank_transfer' && (
              <div
                className="mt-3.5 pt-3 border-t border-ln flex flex-col gap-2.5"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Reference Number Box */}
                <div className="p-3 rounded-[12px] bg-sb border border-ia/30 flex items-center justify-between">
                  <div>
                    <span className="block text-[10.5px] font-semibold text-t3 uppercase tracking-wider">
                      {c.methods.bankTransfer.refLabel}
                    </span>
                    <span className="font-mono text-[15px] font-extrabold text-ia tracking-wider">
                      {c.methods.bankTransfer.refNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyReference(c.methods.bankTransfer.refNumber)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] bg-sf border border-ln text-tx hover:border-ia text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    {copiedRef ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-ok" />
                        <span className="text-ok">{c.methods.bankTransfer.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-t3" />
                        <span>{c.methods.bankTransfer.copyRef}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col gap-1 text-[11.5px] text-t2">
                  <div className="flex justify-between">
                    <span className="text-t3">{c.methods.bankTransfer.bankNameLabel}:</span>
                    <span className="font-semibold text-tx">{c.methods.bankTransfer.bankNameValue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-t3">{c.methods.bankTransfer.accountTitleLabel}:</span>
                    <span className="font-semibold text-tx">{c.methods.bankTransfer.accountTitleValue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-t3">{c.methods.bankTransfer.ibanLabel}:</span>
                    <span className="font-mono text-[11px] font-semibold text-tx">{c.methods.bankTransfer.ibanValue}</span>
                  </div>
                </div>

                <p className="text-[10.5px] text-t3 italic">
                  {c.methods.bankTransfer.instructions}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Security badge */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-t3 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-ok" />
          <span>{c.securityNote}</span>
        </div>

        {/* Primary CTA: "Pay Rs 164,500" */}
        <div className="pt-2 sticky bottom-0 bg-sf">
          <Button
            variant="primary"
            size="lg"
            onClick={handlePay}
            className="w-full flex items-center justify-center gap-2 shadow-brand"
          >
            <Lock className="w-4 h-4" />
            <span>
              {c.payCtaPrefix} {formattedPrice}
            </span>
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
};
