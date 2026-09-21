import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useSessionStore } from '@/store/useSessionStore';
import { copy } from '@/copy';
import { Bell, Zap, Plane, Users, Check } from 'lucide-react';

export const NotificationPrimerScreen: React.FC = () => {
  const navigate = useNavigate();
  const { setOnboarded } = useSessionStore();

  const handleComplete = () => {
    setOnboarded(true);
    navigate('/home', { replace: true });
  };

  const benefits = [
    {
      id: 'benefit-1',
      title: copy.screens.notificationPrimer.benefit1Title,
      body: copy.screens.notificationPrimer.benefit1Body,
      icon: Zap,
      iconColor: 'text-ok',
      bgColor: 'bg-ok-bg/30',
    },
    {
      id: 'benefit-2',
      title: copy.screens.notificationPrimer.benefit2Title,
      body: copy.screens.notificationPrimer.benefit2Body,
      icon: Plane,
      iconColor: 'text-ia',
      bgColor: 'bg-ia/10',
    },
    {
      id: 'benefit-3',
      title: copy.screens.notificationPrimer.benefit3Title,
      body: copy.screens.notificationPrimer.benefit3Body,
      icon: Users,
      iconColor: 'text-soc',
      bgColor: 'bg-soc/10',
    },
  ];

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center selection:bg-ia/20">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col justify-between">
        {/* Top AppBar */}
        <AppBar
          title=""
          showBack={true}
          onBack={() => navigate('/auth/interests')}
          className="border-b-0 bg-transparent"
        />

        {/* Content Body */}
        <div className="flex-1 px-4 flex flex-col justify-center pt-2 pb-6">
          {/* Bell Icon Hero with Pulse Glow */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="relative mb-5">
              {/* Outer decorative halo */}
              <div className="absolute -inset-2.5 rounded-full bg-ia/20 blur-md animate-pulse" />
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-ia to-aiq flex items-center justify-center shadow-lg text-white">
                <Bell className="w-9 h-9" />
              </div>
            </div>

            <h1 className="text-[24px] font-extrabold text-tx tracking-tight leading-tight mb-2">
              {copy.screens.notificationPrimer.title}
            </h1>
            <p className="text-[14px] text-t2 font-medium leading-relaxed max-w-[300px]">
              {copy.screens.notificationPrimer.subtitle}
            </p>
          </div>

          {/* Benefits Cards */}
          <div className="flex flex-col gap-3">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <Card
                  key={b.id}
                  className="p-3.5 flex items-start gap-3 bg-sf border-ln text-start"
                >
                  <div
                    className={`w-9 h-9 rounded-xl ${b.bgColor} flex items-center justify-center flex-shrink-0 ${b.iconColor}`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[14px] font-bold text-tx leading-tight">
                      {b.title}
                    </h3>
                    <p className="text-[12px] text-t2 leading-normal mt-0.5">
                      {b.body}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4 pb-8 pt-2 flex flex-col gap-2.5">
          <Button
            id="notifications-turn-on-btn"
            variant="primary"
            size="lg"
            onClick={handleComplete}
            className="w-full"
          >
            <span className="flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              {copy.screens.notificationPrimer.turnOn}
            </span>
          </Button>

          <Button
            id="notifications-not-now-btn"
            variant="ghost"
            size="md"
            onClick={handleComplete}
            className="w-full text-t2 hover:text-tx"
          >
            {copy.screens.notificationPrimer.notNow}
          </Button>
        </div>
      </div>
    </div>
  );
};
