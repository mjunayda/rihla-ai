import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { useSessionStore } from '@/store/useSessionStore';
import { copy } from '@/copy';
import { ArrowRight, Shield } from 'lucide-react';

export const PhoneEntryScreen: React.FC = () => {
  const navigate = useNavigate();
  const { phone, setPhone } = useSessionStore();

  // Strip initial prefix if present in store, default to 300 1234567
  const initialRaw = phone.replace(/^\+92\s?/, '') || '300 1234567';
  const [phoneNumber, setPhoneNumber] = useState(initialRaw);
  const [error, setError] = useState('');

  const formatPhoneNumber = (val: string) => {
    // Keep only digits
    const digits = val.replace(/\D/g, '').slice(0, 10);
    if (digits.length <= 3) return digits;
    return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setError('Please enter a valid Pakistani mobile number');
      return;
    }
    const fullPhone = `+92 ${phoneNumber}`;
    setPhone(fullPhone);
    navigate('/auth/otp');
  };

  const handleOAuthLogin = (_provider: 'apple' | 'google') => {
    const fullPhone = `+92 ${phoneNumber || '300 1234567'}`;
    setPhone(fullPhone);
    navigate('/auth/otp');
  };

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center selection:bg-ia/20">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col justify-between">
        {/* Top AppBar */}
        <AppBar
          title=""
          showBack={true}
          onBack={() => navigate('/auth/role')}
          className="border-b-0 bg-transparent"
        />

        {/* Form Body */}
        <div className="flex-1 px-4 flex flex-col justify-start pt-2 pb-6">
          <div className="mb-6">
            <span className="text-[12px] font-mono font-bold text-ia uppercase tracking-wider block mb-1">
              Step 2 of 5
            </span>
            <h1 className="text-[24px] font-extrabold text-tx tracking-tight leading-tight mb-2">
              {copy.screens.phoneEntry.title}
            </h1>
            <p className="text-[14px] text-t2 font-medium leading-relaxed">
              {copy.screens.phoneEntry.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Phone Number Field with 🇵🇰 +92 prefix */}
            <div className="flex flex-col text-start">
              <label
                htmlFor="phone-input"
                className="text-[12.5px] font-semibold text-t2 mb-1.5 select-none"
              >
                {copy.screens.phoneEntry.phoneLabel}
              </label>

              <div
                className={`flex items-center w-full h-[52px] rounded-[14px] border-[1.5px] bg-sf transition-all duration-150 ${
                  error
                    ? 'border-er focus-within:ring-2 focus-within:ring-er/25'
                    : 'border-ln focus-within:border-ia focus-within:ring-2 focus-within:ring-ia/25 hover:border-ls'
                }`}
              >
                {/* Prefix badge */}
                <div className="flex items-center gap-1.5 ps-3.5 pe-2.5 py-2 border-e border-ln/70 flex-shrink-0 select-none">
                  <span className="text-[18px] leading-none" role="img" aria-label="Pakistan Flag">
                    🇵🇰
                  </span>
                  <span className="text-[15px] font-mono font-semibold text-tx">
                    {copy.screens.phoneEntry.countryCode}
                  </span>
                </div>

                {/* Input box */}
                <input
                  id="phone-input"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  autoFocus
                  placeholder={copy.screens.phoneEntry.phonePlaceholder}
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  className="flex-1 h-full ps-3 pe-3.5 bg-transparent text-[15px] font-mono font-medium text-tx placeholder:text-t3 outline-none"
                />
              </div>

              {error && (
                <span className="text-[11.5px] text-er font-medium mt-1 ps-1">
                  {error}
                </span>
              )}
            </div>

            {/* Continue Button */}
            <Button
              id="phone-continue-btn"
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
            >
              <span className="flex items-center justify-center gap-2">
                {copy.screens.phoneEntry.continue}
                <ArrowRight className="w-4 h-4" />
              </span>
            </Button>
          </form>

          {/* Terms and Privacy notice */}
          <div className="flex items-start gap-2 mt-4 px-1 text-center justify-center">
            <p className="text-[11.5px] text-t3 leading-relaxed">
              {copy.screens.phoneEntry.termsPrefix}
              <span className="text-ia underline font-semibold cursor-pointer">
                {copy.screens.phoneEntry.termsLink}
              </span>
              {copy.screens.phoneEntry.termsAnd}
              <span className="text-ia underline font-semibold cursor-pointer">
                {copy.screens.phoneEntry.privacyLink}
              </span>
              {copy.screens.phoneEntry.termsSuffix}
            </p>
          </div>

          {/* Social login divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-[1px] bg-ln" />
            <span className="text-[11.5px] text-t3 uppercase tracking-wider font-semibold">
              {copy.screens.phoneEntry.divider}
            </span>
            <div className="flex-1 h-[1px] bg-ln" />
          </div>

          {/* OAuth Buttons */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              id="apple-auth-btn"
              onClick={() => handleOAuthLogin('apple')}
              className="w-full h-[50px] rounded-[14px] bg-sf border border-ln hover:border-ls flex items-center justify-center gap-2.5 text-[14px] font-bold text-tx transition-all active:scale-[0.99] cursor-pointer"
            >
              {/* Apple Icon */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 170 170">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.69-7.85-12-14.43-6-9.16-10.74-19.64-14.22-31.45-3.48-11.8-5.22-23.01-5.22-33.62 0-14.15 3.49-25.75 10.46-34.8 6.97-9.05 15.74-13.68 26.31-13.9 4.35 0 9.28 1.13 14.79 3.39 5.51 2.26 9.4 3.45 11.66 3.57 1.85-.24 5.86-1.5 12.04-3.79 6.18-2.28 11.51-3.29 16-3.02 12.18.66 22.07 5.25 29.68 13.78-10.87 6.64-16.19 15.75-15.96 27.32.22 9.04 3.75 16.71 10.59 23.01 6.84 6.3 14.89 9.87 24.15 10.7-2.06 6.31-4.63 12.82-7.72 19.53zm-27.53-102.7c0 7.39-2.73 14.33-8.19 20.82-5.46 6.49-12.19 10.36-20.19 11.61-.43-1.09-.65-2.28-.65-3.57 0-7.17 2.82-14.24 8.46-21.2 5.64-6.96 12.48-10.87 20.57-11.73z" />
              </svg>
              <span>{copy.screens.phoneEntry.continueWithApple}</span>
            </button>

            <button
              type="button"
              id="google-auth-btn"
              onClick={() => handleOAuthLogin('google')}
              className="w-full h-[50px] rounded-[14px] bg-sf border border-ln hover:border-ls flex items-center justify-center gap-2.5 text-[14px] font-bold text-tx transition-all active:scale-[0.99] cursor-pointer"
            >
              {/* Google G icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="var(--brand-google-blue)"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
                />
                <path
                  fill="var(--brand-google-green)"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.94H1.24v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="var(--brand-google-yellow)"
                  d="M5.28 14.26c-.25-.72-.38-1.49-.38-2.26s.13-1.54.38-2.26V6.59H1.24C.45 8.16 0 9.92 0 12c0 2.08.45 3.84 1.24 5.41l4.04-3.15z"
                />
                <path
                  fill="var(--brand-google-red)"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.24 6.59l4.04 3.15c.95-2.84 3.6-4.99 6.72-4.99z"
                />
              </svg>
              <span>{copy.screens.phoneEntry.continueWithGoogle}</span>
            </button>
          </div>
        </div>

        {/* Security badge at bottom */}
        <div className="px-4 pb-6 flex items-center justify-center gap-1.5 text-t3 text-[11.5px]">
          <Shield className="w-3.5 h-3.5 text-ok" />
          <span>256-bit encrypted phone authentication</span>
        </div>
      </div>
    </div>
  );
};
