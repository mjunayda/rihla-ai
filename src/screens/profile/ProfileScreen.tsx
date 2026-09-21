import React from 'react';
import { User, Settings } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { copy } from '@/copy';

export const ProfileScreen: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-bg">
      <AppBar
        title={copy.screens.profile.title}
        subtitle={copy.screens.profile.subtitle}
        showBack={false}
      />
      <div className="flex-1 flex items-center justify-center p-4">
        <EmptyState
          icon={<User className="w-8 h-8 text-ia" />}
          heading={copy.screens.profile.emptyHeading}
          body={copy.screens.profile.emptyBody}
          cta={
            <Button
              variant="primary"
              size="md"
              className="min-w-[160px]"
            >
              <Settings className="w-4 h-4 me-2" />
              {copy.screens.profile.emptyCta}
            </Button>
          }
        />
      </div>
    </div>
  );
};
