import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Camera, CheckCircle2 } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Pill } from '@/components/ui/Pill';
import { useSessionStore } from '@/store/useSessionStore';
import { copy } from '@/copy';

const AIRPORT_OPTIONS = [
  { code: 'LHE', name: 'Lahore (Allama Iqbal Intl)' },
  { code: 'KHI', name: 'Karachi (Jinnah Intl)' },
  { code: 'ISB', name: 'Islamabad (Islamabad Intl)' },
  { code: 'PEW', name: 'Peshawar (Bacha Khan Intl)' },
];

export const EditProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { name, handle, homeAirport, bio, setName, setHandle, setHomeAirport, setBio } = useSessionStore();

  const [formName, setFormName] = useState(name);
  const [formHandle, setFormHandle] = useState(handle);
  const [formAirport, setFormAirport] = useState(homeAirport || 'LHE');
  const [formBio, setFormBio] = useState(bio || '');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setName(formName.trim());
    setHandle(formHandle.trim());
    setHomeAirport(formAirport);
    setBio(formBio.trim());
    setIsSaved(true);
    setTimeout(() => {
      navigate(-1);
    }, 800);
  };

  return (
    <div className="flex-1 flex flex-col bg-bg h-full min-h-screen">
      <AppBar
        title={copy.screens.profile.edit.title}
        subtitle={copy.screens.profile.edit.subtitle}
        showBack={true}
        onBack={() => navigate(-1)}
      />

      {/* Floating success toast */}
      {isSaved && (
        <div className="fixed top-4 start-1/2 -translate-x-1/2 z-50 bg-tx text-bg text-[12.5px] font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-ln animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-ok" />
          <span>{copy.screens.profile.edit.savedToast}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-4 flex flex-col gap-5">
        {/* Avatar header */}
        <div className="flex flex-col items-center justify-center pt-2 pb-1">
          <div className="relative cursor-pointer group">
            <Avatar
              initials="MJ"
              size={78}
              gradientVariant="grad-2"
              storyRing="unseen"
            />
            <div className="absolute bottom-0 end-0 w-7 h-7 rounded-full bg-ia text-white flex items-center justify-center shadow-md border-2 border-sf group-hover:scale-110 transition-transform">
              <Camera className="w-3.5 h-3.5" />
            </div>
          </div>
          <span className="text-[11.5px] font-semibold text-t3 mt-2">
            Tap to change profile avatar
          </span>
        </div>

        {/* Name Input */}
        <div className="flex flex-col gap-1.5">
          <Input
            label={copy.screens.profile.edit.fullNameLabel}
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="e.g. Muhammad Junaid"
            required
          />
        </div>

        {/* Handle Input with Available check */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[12.5px] font-semibold text-tx">
              {copy.screens.profile.edit.handleLabel}
            </label>
            <Pill variant="success" className="text-[9.5px] font-bold">
              ✓ {copy.screens.profile.edit.handleAvailable}
            </Pill>
          </div>
          <Input
            value={formHandle}
            onChange={(e) => setFormHandle(e.target.value)}
            placeholder="@username"
            required
          />
        </div>

        {/* Home Airport Selector */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-[12.5px] font-semibold text-tx">
              {copy.screens.profile.edit.airportLabel}
            </label>
            <span className="text-[11px] font-mono text-ia font-bold">
              {formAirport}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {AIRPORT_OPTIONS.map((airport) => {
              const isSelected = formAirport === airport.code;
              return (
                <button
                  type="button"
                  key={airport.code}
                  onClick={() => setFormAirport(airport.code)}
                  className={`p-2.5 rounded-[12px] border text-start flex items-center gap-2 transition-all ${
                    isSelected
                      ? 'bg-ia/10 border-ia text-tx ring-1 ring-ia/30'
                      : 'bg-sf border-ln text-t2 hover:border-ia/40'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-[8px] flex items-center justify-center font-mono font-bold text-[11.5px] ${
                      isSelected ? 'bg-ia text-white' : 'bg-sb text-tx'
                    }`}
                  >
                    {airport.code}
                  </div>
                  <div className="flex-1 truncate">
                    <span className="text-[12px] font-bold text-tx block truncate">
                      {airport.code}
                    </span>
                    <span className="text-[10px] text-t3 block truncate">
                      {airport.name.split('(')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-t3 leading-tight">
            {copy.screens.profile.edit.airportHelper}
          </p>
        </div>

        {/* Bio Textarea */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[12.5px] font-semibold text-tx">
              {copy.screens.profile.edit.bioLabel}
            </label>
            <span className="text-[11px] text-t3 font-mono">
              {formBio.length} / 160
            </span>
          </div>
          <textarea
            value={formBio}
            onChange={(e) => setFormBio(e.target.value.slice(0, 160))}
            placeholder={copy.screens.profile.edit.bioPlaceholder}
            rows={4}
            className="w-full rounded-[14px] bg-sf border border-ln p-3 text-[14px] text-tx placeholder:text-t3 focus:outline-none focus:border-ia focus:ring-2 focus:ring-ia/20 resize-none transition-all"
          />
        </div>

        {/* Save Button */}
        <div className="pt-2 mt-auto">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full text-[15px] font-bold"
          >
            <Check className="w-4 h-4 me-2" />
            {copy.screens.profile.edit.saveButton}
          </Button>
        </div>
      </form>
    </div>
  );
};
