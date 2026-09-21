import React from 'react';
import { MapPin, Plus } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { copy } from '@/copy';

export const TripsScreen: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-bg">
      <AppBar
        title={copy.screens.trips.title}
        subtitle={copy.screens.trips.subtitle}
        showBack={false}
      />
      <div className="flex-1 flex items-center justify-center p-4">
        <EmptyState
          icon={<MapPin className="w-8 h-8 text-ia" />}
          heading={copy.screens.trips.emptyHeading}
          body={copy.screens.trips.emptyBody}
          cta={
            <Button
              variant="primary"
              size="md"
              className="min-w-[160px]"
            >
              <Plus className="w-4 h-4 me-2" />
              {copy.screens.trips.emptyCta}
            </Button>
          }
        />
      </div>
    </div>
  );
};
