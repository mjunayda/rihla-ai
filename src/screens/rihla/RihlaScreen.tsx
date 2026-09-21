import React from 'react';
import { Sparkles, Plane } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { copy } from '@/copy';

export const RihlaScreen: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-bg">
      <AppBar
        title={copy.screens.rihla.title}
        subtitle={copy.screens.rihla.subtitle}
        showBack={false}
      />
      <div className="flex-1 flex items-center justify-center p-4">
        <EmptyState
          icon={<Sparkles className="w-8 h-8 text-ia" />}
          heading={copy.screens.rihla.emptyHeading}
          body={copy.screens.rihla.emptyBody}
          cta={
            <Button
              variant="primary"
              size="md"
              className="min-w-[180px]"
            >
              <Plane className="w-4 h-4 me-2" />
              {copy.screens.rihla.emptyCta}
            </Button>
          }
        />
      </div>
    </div>
  );
};
