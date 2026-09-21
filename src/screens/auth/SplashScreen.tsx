import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '@/store/useSessionStore';
import { LogoMark } from '@/components/domain/LogoMark';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { copy } from '@/copy';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    // Smooth progress bar animation over 1.2s
    const timer1 = setTimeout(() => setProgress(45), 300);
    const timer2 = setTimeout(() => setProgress(85), 700);
    const timer3 = setTimeout(() => setProgress(100), 1100);

    const redirectTimer = setTimeout(() => {
      // Check session store: onboarded=true -> /home, else -> /onboarding
      const { onboarded } = useSessionStore.getState();
      if (onboarded) {
        navigate('/home', { replace: true });
      } else {
        navigate('/onboarding', { replace: true });
      }
    }, 1350);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  return (
    <div className="dark min-h-screen bg-bg text-tx flex items-center justify-center select-none">
      <div className="w-full max-w-[390px] h-screen flex flex-col justify-between items-center px-6 py-16 relative overflow-hidden">
        {/* Top spacer */}
        <div className="w-full flex justify-end">
          <span className="text-[11px] font-mono text-t3">
            {copy.screens.splash.version}
          </span>
        </div>

        {/* Center: Arabic LogoMark رحلة + RIHLA AI Wordmark */}
        <div className="flex flex-col items-center gap-6 my-auto">
          <LogoMark size="display" showWordmark={true} />
        </div>

        {/* Bottom: Loading bar + status */}
        <div className="w-full max-w-[240px] flex flex-col items-center gap-3">
          <ProgressBar value={progress} showValue={false} className="w-full" />
          <p className="text-[12px] text-t3 font-medium text-center truncate">
            {copy.screens.splash.loading}
          </p>
        </div>
      </div>
    </div>
  );
};
