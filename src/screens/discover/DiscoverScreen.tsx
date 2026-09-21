import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Sparkles } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { copy } from '@/copy';

export const DiscoverScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col bg-bg">
      <AppBar
        title={copy.screens.discover.title}
        subtitle={copy.screens.discover.subtitle}
        showBack={false}
      />
      <div className="flex-1 flex items-center justify-center p-4">
        <EmptyState
          icon={<Compass className="w-8 h-8 text-ia" />}
          heading={copy.screens.discover.emptyHeading}
          body={copy.screens.discover.emptyBody}
          cta={
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate('/rihla')}
              className="min-w-[160px]"
            >
              <Sparkles className="w-4 h-4 me-2" />
              {copy.screens.discover.emptyCta}
            </Button>
          }
        />
      </div>
    </div>
  );
};
