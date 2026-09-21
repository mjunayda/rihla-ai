import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '@/store/useSessionStore';
import { LogoMark } from '@/components/domain/LogoMark';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { copy } from '@/copy';
import { Sparkles, Users, ArrowRight, RotateCcw, Wrench } from 'lucide-react';

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const { setOnboarded } = useSessionStore();

  const handleCompleteOnboarding = () => {
    setOnboarded(true);
    navigate('/home');
  };

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center">
      <div className="w-full max-w-[390px] h-screen flex flex-col justify-between p-4 pb-8 overflow-y-auto">
        {/* Top bar with dev sandbox shortcut */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-xs text-t3 hover:text-tx cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{copy.screens.onboarding.backToSplash}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/dev')}
            className="flex items-center gap-1.5 text-xs text-ia hover:underline cursor-pointer"
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>{copy.nav.dev}</span>
          </button>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col items-center text-center my-auto py-6">
          <div className="mb-6">
            <LogoMark size="lg" showWordmark={true} />
          </div>

          <h1 className="text-2xl font-extrabold text-tx tracking-tight leading-snug mb-2">
            {copy.screens.onboarding.title}
          </h1>
          <p className="text-sm text-t2 leading-relaxed max-w-[280px]">
            {copy.screens.onboarding.subtitle}
          </p>

          {/* Feature Highlights */}
          <div className="w-full flex flex-col gap-3 mt-8">
            <Card className="flex items-center gap-3 p-3.5 text-start">
              <div className="w-10 h-10 rounded-xl bg-sb flex items-center justify-center text-ia flex-shrink-0">
                <Sparkles className="w-5 h-5 text-ia" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-tx">
                  {copy.screens.onboarding.feature1Title}
                </span>
                <span className="text-xs text-t3 leading-tight mt-0.5">
                  {copy.screens.onboarding.feature1Body}
                </span>
              </div>
            </Card>

            <Card className="flex items-center gap-3 p-3.5 text-start">
              <div className="w-10 h-10 rounded-xl bg-sb flex items-center justify-center text-ia flex-shrink-0">
                <Users className="w-5 h-5 text-ia" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-tx">
                  {copy.screens.onboarding.feature2Title}
                </span>
                <span className="text-xs text-t3 leading-tight mt-0.5">
                  {copy.screens.onboarding.feature2Body}
                </span>
              </div>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5">
          <Button
            variant="primary"
            size="lg"
            onClick={handleCompleteOnboarding}
            className="w-full"
          >
            <span className="flex items-center justify-center gap-2">
              {copy.screens.onboarding.getStarted}
              <ArrowRight className="w-4 h-4" />
            </span>
          </Button>

          <Button
            variant="ghost"
            size="md"
            onClick={handleCompleteOnboarding}
            className="w-full text-t3 hover:text-tx"
          >
            {copy.screens.onboarding.skipToApp}
          </Button>
        </div>
      </div>
    </div>
  );
};
