import React from 'react';
import { copy } from '@/copy';

export const RihlaScreen: React.FC = () => {
  return (
    <div className="p-4 flex flex-col gap-2">
      <h1 className="text-xl font-extrabold text-tx">{copy.screens.rihla.title}</h1>
      <p className="text-sm text-t2">{copy.screens.rihla.subtitle}</p>
    </div>
  );
};
