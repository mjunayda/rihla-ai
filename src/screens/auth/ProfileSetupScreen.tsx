import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar, AvatarGradient } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { useSessionStore } from '@/store/useSessionStore';
import { copy } from '@/copy';
import { Camera, Check, ArrowRight, PlaneTakeoff } from 'lucide-react';

const GRADIENTS: AvatarGradient[] = [
  'grad-2',
  'gradient-fuchsia-violet',
  'gradient-azure-cyan',
  'gradient-indigo-fuchsia',
  'gradient-cyan-azure',
];

const AIRPORTS = [
  {
    code: copy.screens.profileSetup.lheCode,
    city: 'Lahore',
    name: copy.screens.profileSetup.lheName,
  },
  {
    code: copy.screens.profileSetup.khiCode,
    city: 'Karachi',
    name: copy.screens.profileSetup.khiName,
  },
  {
    code: copy.screens.profileSetup.isbCode,
    city: 'Islamabad',
    name: copy.screens.profileSetup.isbName,
  },
];

export const ProfileSetupScreen: React.FC = () => {
  const navigate = useNavigate();
  const { name, handle, homeAirport, setName, setHandle, setHomeAirport } = useSessionStore();

  const [displayName, setDisplayName] = useState(name || 'Muhammad Junaid');
  const [userHandle, setUserHandle] = useState((handle || '@junaid.travels').replace(/^@/, ''));
  const [selectedAirport, setSelectedAirport] = useState(homeAirport || 'LHE');
  const [gradientIdx, setGradientIdx] = useState(0);

  // Compute initials from display name
  const initials = displayName
    .trim()
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() || '')
    .slice(0, 2)
    .join('') || 'RA';

  const handleCycleAvatar = () => {
    setGradientIdx((prev) => (prev + 1) % GRADIENTS.length);
  };

  const handleContinue = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const finalName = displayName.trim() || 'Muhammad Junaid';
    const finalHandle = userHandle.trim() ? `@${userHandle.trim()}` : '@junaid.travels';
    
    setName(finalName);
    setHandle(finalHandle);
    setHomeAirport(selectedAirport);

    navigate('/auth/interests');
  };

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center selection:bg-ia/20">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col justify-between">
        {/* Top AppBar */}
        <AppBar
          title=""
          showBack={true}
          onBack={() => navigate('/auth/otp')}
          className="border-b-0 bg-transparent"
        />

        {/* Content Body */}
        <div className="flex-1 px-4 flex flex-col justify-start pt-2 pb-6">
          <div className="mb-5">
            <span className="text-[12px] font-mono font-bold text-ia uppercase tracking-wider block mb-1">
              Step 4 of 5
            </span>
            <h1 className="text-[24px] font-extrabold text-tx tracking-tight leading-tight mb-2">
              {copy.screens.profileSetup.title}
            </h1>
            <p className="text-[14px] text-t2 font-medium leading-relaxed">
              {copy.screens.profileSetup.subtitle}
            </p>
          </div>

          {/* Avatar with Edit Badge */}
          <div className="flex flex-col items-center justify-center my-3">
            <div className="relative cursor-pointer group" onClick={handleCycleAvatar}>
              <Avatar
                size={78}
                initials={initials}
                gradientVariant={GRADIENTS[gradientIdx]}
                className="shadow-md transition-transform duration-200 group-hover:scale-105"
              />
              {/* Edit badge */}
              <button
                type="button"
                aria-label={copy.screens.profileSetup.avatarEditAria}
                className="absolute bottom-0 end-0 w-7 h-7 rounded-full bg-sf border-2 border-bg shadow flex items-center justify-center text-tx hover:text-ia transition-colors cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-ia" />
              </button>
            </div>
            <span className="text-[11.5px] text-t3 mt-2 font-medium">
              Tap to switch gradient
            </span>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleContinue} className="flex flex-col gap-4 mt-2">
            {/* Display Name Input */}
            <Input
              id="profile-name-input"
              label={copy.screens.profileSetup.nameLabel}
              placeholder={copy.screens.profileSetup.namePlaceholder}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="text-[15px]"
            />

            {/* Handle Input with Live Available badge */}
            <div className="flex flex-col text-start">
              <div className="flex items-center justify-between mb-1.5 select-none">
                <label
                  htmlFor="profile-handle-input"
                  className="text-[12.5px] font-semibold text-t2"
                >
                  {copy.screens.profileSetup.handleLabel}
                </label>
                {/* Live ✓ Available Badge */}
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-ok bg-ok-bg/30 px-2 py-0.5 rounded-full">
                  <Check className="w-3 h-3 stroke-[3]" />
                  <span>{copy.screens.profileSetup.handleAvailable}</span>
                </span>
              </div>

              <div className="relative flex items-center w-full">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-t3 font-mono font-semibold">
                  @
                </div>
                <input
                  id="profile-handle-input"
                  type="text"
                  placeholder={copy.screens.profileSetup.handlePlaceholder}
                  value={userHandle}
                  onChange={(e) => setUserHandle(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ''))}
                  className="w-full h-[52px] rounded-[14px] border-[1.5px] border-ln bg-sf ps-8 pe-3.5 text-[15px] font-mono font-medium text-tx placeholder:text-t3 outline-none focus:border-ia focus:ring-2 focus:ring-ia/25 hover:border-ls transition-all"
                />
              </div>
            </div>

            {/* Home Airport Picker (LHE / KHI / ISB) */}
            <div className="flex flex-col text-start mt-1">
              <label className="text-[12.5px] font-semibold text-t2 mb-2 select-none flex items-center gap-1.5">
                <PlaneTakeoff className="w-3.5 h-3.5 text-ia" />
                <span>{copy.screens.profileSetup.homeAirportLabel}</span>
              </label>

              <div className="flex flex-col gap-2">
                {AIRPORTS.map((apt) => {
                  const isSelected = selectedAirport === apt.code;
                  return (
                    <Card
                      key={apt.code}
                      onClick={() => setSelectedAirport(apt.code)}
                      className={`p-3 transition-all duration-150 cursor-pointer flex items-center justify-between text-start ${
                        isSelected
                          ? 'border-ia bg-ia/5 ring-2 ring-ia/20'
                          : 'border-ln bg-sf hover:border-ls'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-9 rounded-lg flex items-center justify-center font-mono font-bold text-[13px] ${
                            isSelected
                              ? 'bg-ia text-white'
                              : 'bg-sb text-tx border border-ln'
                          }`}
                        >
                          {apt.code}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[14px] font-bold text-tx leading-tight">
                            {apt.city}
                          </span>
                          <span className="text-[11.5px] text-t3 leading-tight mt-0.5">
                            {apt.name}
                          </span>
                        </div>
                      </div>

                      {/* Selection Radio / Check Indicator */}
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                          isSelected
                            ? 'border-ia bg-ia text-white'
                            : 'border-ls bg-transparent'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </form>
        </div>

        {/* Bottom CTA */}
        <div className="px-4 pb-8 pt-2">
          <Button
            id="profile-continue-btn"
            variant="primary"
            size="lg"
            onClick={handleContinue}
            className="w-full"
          >
            <span className="flex items-center justify-center gap-2">
              {copy.screens.profileSetup.continue}
              <ArrowRight className="w-4 h-4" />
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};
