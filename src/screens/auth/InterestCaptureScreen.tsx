import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useSessionStore } from '@/store/useSessionStore';
import { copy } from '@/copy';
import { ArrowRight } from 'lucide-react';

export const InterestCaptureScreen: React.FC = () => {
  const navigate = useNavigate();
  const { interests, setInterests } = useSessionStore();

  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    interests && interests.length > 0
      ? interests
      : ['Mountains', 'Umrah & Ziyarat', 'City breaks']
  );

  const interestList = copy.screens.interestCapture.interests;

  const toggleInterest = (label: string) => {
    setSelectedInterests((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleContinue = () => {
    setInterests(selectedInterests);
    navigate('/auth/notifications');
  };

  const handleSkip = () => {
    // Retain default or current selection and proceed
    navigate('/auth/notifications');
  };

  const selectedCount = selectedInterests.length;
  const buttonText =
    selectedCount > 0
      ? `${copy.screens.interestCapture.continue} · ${selectedCount} ${copy.screens.interestCapture.selectedWord}`
      : copy.screens.interestCapture.continue;

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center selection:bg-ia/20">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col justify-between">
        {/* Top Header with Back and Skip */}
        <div>
          <AppBar
            title=""
            showBack={true}
            onBack={() => navigate('/auth/profile')}
            actions={[
              {
                id: 'skip-interests',
                label: copy.screens.interestCapture.skip,
                icon: (
                  <span className="text-[13px] font-semibold text-t2 hover:text-tx px-2 py-1">
                    {copy.screens.interestCapture.skip}
                  </span>
                ),
                onClick: handleSkip,
              },
            ]}
            className="border-b-0 bg-transparent"
          />
          {/* Progress bar across width */}
          <div className="px-4">
            <ProgressBar value={85} showValue={false} className="h-1.5" />
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 px-4 flex flex-col justify-start pt-4 pb-6">
          <div className="mb-6">
            <span className="text-[12px] font-mono font-bold text-ia uppercase tracking-wider block mb-1">
              Step 5 of 5
            </span>
            <h1 className="text-[24px] font-extrabold text-tx tracking-tight leading-tight mb-2">
              {copy.screens.interestCapture.title}
            </h1>
            <p className="text-[14px] text-t2 font-medium leading-relaxed">
              {copy.screens.interestCapture.subtitle}
            </p>
          </div>

          {/* 12 Emoji Chips Grid */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {interestList.map((item) => {
              const isSelected = selectedInterests.includes(item.label);
              return (
                <FilterChip
                  key={item.id}
                  id={`interest-chip-${item.id}`}
                  selected={isSelected}
                  onClick={() => toggleInterest(item.label)}
                  className="py-2 px-3.5 text-[13px] rounded-2xl"
                  icon={<span className="text-[16px] me-1">{item.emoji}</span>}
                >
                  {item.label}
                </FilterChip>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="px-4 pb-8 pt-2">
          <Button
            id="interests-continue-btn"
            variant="primary"
            size="lg"
            onClick={handleContinue}
            className="w-full"
          >
            <span className="flex items-center justify-center gap-2">
              {buttonText}
              <ArrowRight className="w-4 h-4" />
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};
