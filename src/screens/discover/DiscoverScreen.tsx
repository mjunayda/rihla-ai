import React from 'react';
import { copy } from '@/copy';

export const DiscoverScreen: React.FC = () => {
  return (
    <div className="p-4 flex flex-col gap-2">
      <h1 className="text-xl font-extrabold text-tx">{copy.screens.discover.title}</h1>
      <p className="text-sm text-t2">{copy.screens.discover.subtitle}</p>
    </div>
  );
};
