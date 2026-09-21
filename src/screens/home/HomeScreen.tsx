import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Sparkles, Wrench } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { copy } from '@/copy';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col bg-bg">
      <AppBar
        title={copy.screens.home.title}
        subtitle={copy.screens.home.subtitle}
        showBack={false}
        actions={
          <button
            type="button"
            onClick={() => navigate('/dev')}
            aria-label={copy.nav.dev}
            className="w-8 h-8 rounded-full bg-sb flex items-center justify-center text-tx hover:text-ia cursor-pointer"
          >
            <Wrench className="w-4 h-4" />
          </button>
        }
      />
      <div className="flex-1 flex items-center justify-center p-4">
        <EmptyState
          icon={<Home className="w-8 h-8 text-ia" />}
          heading={copy.screens.home.emptyHeading}
          body={copy.screens.home.emptyBody}
          cta={
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate('/discover')}
              className="min-w-[160px]"
            >
              <Sparkles className="w-4 h-4 me-2" />
              {copy.screens.home.emptyCta}
            </Button>
          }
        />
      </div>
    </div>
  );
};
