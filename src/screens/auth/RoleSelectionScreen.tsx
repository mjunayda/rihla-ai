import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/copy';
import { Compass, ShieldCheck, Briefcase, Check, ArrowRight } from 'lucide-react';

export type RoleOption = 'traveller' | 'captain' | 'business';

export const RoleSelectionScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<RoleOption>('traveller');

  const handleContinue = () => {
    // Prototype: Visual only, always proceeds as Traveller
    navigate('/auth/phone');
  };

  const roles = [
    {
      id: 'traveller' as RoleOption,
      title: copy.screens.roleSelection.travellerTitle,
      body: copy.screens.roleSelection.travellerBody,
      icon: Compass,
      badge: copy.screens.roleSelection.travellerBadge,
      badgeVariant: 'brand' as const,
      accentGlow: 'border-ia bg-ia/5 ring-2 ring-ia/20',
    },
    {
      id: 'captain' as RoleOption,
      title: copy.screens.roleSelection.captainTitle,
      body: copy.screens.roleSelection.captainBody,
      icon: ShieldCheck,
      badge: copy.screens.roleSelection.captainBadge,
      badgeVariant: 'warning' as const,
      accentGlow: 'border-wn bg-wn/5 ring-2 ring-wn/20',
    },
    {
      id: 'business' as RoleOption,
      title: copy.screens.roleSelection.businessTitle,
      body: copy.screens.roleSelection.businessBody,
      icon: Briefcase,
      badge: copy.screens.roleSelection.businessBadge,
      badgeVariant: 'neutral' as const,
      accentGlow: 'border-ls bg-sb ring-2 ring-ls/20',
    },
  ];

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center selection:bg-ia/20">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col justify-between">
        {/* Top AppBar */}
        <AppBar
          title=""
          showBack={true}
          onBack={() => navigate('/onboarding')}
          className="border-b-0 bg-transparent"
        />

        {/* Content Body */}
        <div className="flex-1 px-4 flex flex-col justify-start pt-2 pb-6">
          <div className="mb-6">
            <span className="text-[12px] font-mono font-bold text-ia uppercase tracking-wider block mb-1">
              Step 1 of 5
            </span>
            <h1 className="text-[24px] font-extrabold text-tx tracking-tight leading-tight mb-2">
              {copy.screens.roleSelection.title}
            </h1>
            <p className="text-[14px] text-t2 font-medium leading-relaxed">
              {copy.screens.roleSelection.subtitle}
            </p>
          </div>

          {/* Role Cards List */}
          <div className="flex flex-col gap-3.5">
            {roles.map((role) => {
              const isSelected = selectedRole === role.id;
              const Icon = role.icon;

              return (
                <Card
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-4 transition-all duration-200 cursor-pointer text-start relative overflow-hidden ${
                    isSelected
                      ? role.accentGlow
                      : 'border-ln bg-sf hover:border-ls'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sb flex items-center justify-center flex-shrink-0 text-ia">
                      <Icon className="w-5 h-5 text-ia" />
                    </div>

                    {/* Radio Indicator */}
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                        isSelected
                          ? 'border-ia bg-ia text-sf'
                          : 'border-ls bg-transparent'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-[16px] font-extrabold text-tx">
                        {role.title}
                      </h3>
                      {role.badge && (
                        <Pill variant={role.badgeVariant}>
                          {role.badge}
                        </Pill>
                      )}
                    </div>
                    <p className="text-[13px] text-t2 leading-relaxed">
                      {role.body}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Prototype disclaimer note */}
          <p className="text-[11.5px] text-t3 text-center mt-6">
            {copy.screens.roleSelection.proceedingAs}
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="px-4 pb-8 pt-2">
          <Button
            id="role-continue-btn"
            variant="primary"
            size="lg"
            onClick={handleContinue}
            className="w-full"
          >
            <span className="flex items-center justify-center gap-2">
              {copy.screens.roleSelection.continue}
              <ArrowRight className="w-4 h-4" />
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};
