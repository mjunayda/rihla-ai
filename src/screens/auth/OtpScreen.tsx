import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { OTPInput } from '@/components/ui/OTPInput';
import { Card } from '@/components/ui/Card';
import { useSessionStore } from '@/store/useSessionStore';
import { copy } from '@/copy';
import { AlertCircle, ArrowRight, RotateCw, Sparkles, Edit3 } from 'lucide-react';

export const OtpScreen: React.FC = () => {
  const navigate = useNavigate();
  const { phone } = useSessionStore();
  const [otp, setOtp] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [countdown, setCountdown] = useState(24);

  // Timer countdown from 00:24
  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(24);
    setErrorMessage('');
  };

  const handleVerify = (codeToVerify?: string) => {
    const code = codeToVerify ?? otp;
    if (code.length !== 6) return;

    if (code === '000000') {
      setErrorMessage(copy.screens.otp.errorMessage);
    } else {
      setErrorMessage('');
      navigate('/auth/profile');
    }
  };

  const handleOtpChange = (newVal: string) => {
    setOtp(newVal);
    if (errorMessage) {
      setErrorMessage('');
    }
    if (newVal.length === 6) {
      handleVerify(newVal);
    }
  };

  // Format countdown as MM:SS (e.g. 00:24)
  const formattedTimer = `00:${countdown.toString().padStart(2, '0')}`;

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center selection:bg-ia/20">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col justify-between">
        {/* Top AppBar */}
        <AppBar
          title=""
          showBack={true}
          onBack={() => navigate('/auth/phone')}
          className="border-b-0 bg-transparent"
        />

        {/* Content Body */}
        <div className="flex-1 px-4 flex flex-col justify-start pt-2 pb-6">
          <div className="mb-6">
            <span className="text-[12px] font-mono font-bold text-ia uppercase tracking-wider block mb-1">
              Step 3 of 5
            </span>
            <h1 className="text-[24px] font-extrabold text-tx tracking-tight leading-tight mb-2">
              {copy.screens.otp.title}
            </h1>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-[14px] text-t2 font-medium">
                {copy.screens.otp.subtitlePrefix}{' '}
                <span className="font-mono font-semibold text-tx">
                  {phone || '+92 300 1234567'}
                </span>
              </p>
              <button
                type="button"
                onClick={() => navigate('/auth/phone')}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-ia hover:underline cursor-pointer"
              >
                <Edit3 className="w-3 h-3" />
                <span>{copy.screens.otp.changeNumber}</span>
              </button>
            </div>
          </div>

          {/* OTP 6-box input */}
          <div className="my-3 flex flex-col items-center">
            <OTPInput
              length={6}
              value={otp}
              onChange={handleOtpChange}
              onComplete={(completedCode) => handleVerify(completedCode)}
              hasError={!!errorMessage}
              autoFocus={true}
              className="justify-center"
            />
          </div>

          {/* Inline Error Card (Triggered by 000000) */}
          {errorMessage && (
            <Card
              id="otp-error-card"
              className="mt-4 p-3.5 border border-er bg-er-bg/30 rounded-xl flex items-start gap-2.5 text-start animate-in fade-in zoom-in-95 duration-200"
            >
              <AlertCircle className="w-4 h-4 text-er flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-[13px] font-bold text-er leading-snug">
                  {errorMessage}
                </p>
                <p className="text-[11.5px] text-t2 mt-0.5 leading-normal">
                  Double check your SMS or tap Resend below to request a new code.
                </p>
              </div>
            </Card>
          )}

          {/* Resend Timer & Action */}
          <div className="flex flex-col items-center justify-center mt-6 gap-2">
            {countdown > 0 ? (
              <p className="text-[13px] text-t2 font-medium flex items-center gap-1.5">
                <span>{copy.screens.otp.resendPrefix}</span>
                <span className="font-mono font-bold text-tx tabular-nums bg-sb px-2 py-0.5 rounded-md border border-ln">
                  {formattedTimer}
                </span>
              </p>
            ) : (
              <button
                type="button"
                id="otp-resend-btn"
                onClick={handleResend}
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ia hover:underline cursor-pointer px-3 py-1.5 rounded-full hover:bg-ia/10 transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>{copy.screens.otp.resendAction}</span>
              </button>
            )}
          </div>

          {/* Demo helper bar for rapid verification & testing error */}
          <div className="mt-8 p-3 rounded-xl bg-sb/80 border border-ln/70 flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-[11.5px] text-t3 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-aiq" />
              <span>{copy.screens.otp.demoHint}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                id="demo-otp-pass"
                onClick={() => {
                  setOtp('123456');
                  handleVerify('123456');
                }}
                className="flex-1 py-1.5 px-2 rounded-lg bg-sf border border-ln hover:border-ia text-[12px] font-mono font-bold text-ok text-center cursor-pointer transition-colors shadow-sm"
              >
                {copy.screens.otp.fillSuccessDemo}
              </button>
              <button
                type="button"
                id="demo-otp-fail"
                onClick={() => {
                  setOtp('000000');
                  handleVerify('000000');
                }}
                className="flex-1 py-1.5 px-2 rounded-lg bg-sf border border-ln hover:border-er text-[12px] font-mono font-bold text-er text-center cursor-pointer transition-colors shadow-sm"
              >
                {copy.screens.otp.fillErrorDemo}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Verify Button */}
        <div className="px-4 pb-8 pt-2">
          <Button
            id="otp-verify-btn"
            variant="primary"
            size="lg"
            disabled={otp.length !== 6}
            onClick={() => handleVerify()}
            className="w-full"
          >
            <span className="flex items-center justify-center gap-2">
              {copy.screens.otp.verify}
              <ArrowRight className="w-4 h-4" />
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};
