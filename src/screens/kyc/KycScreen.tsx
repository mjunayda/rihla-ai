import React from 'react';
import { copy } from '@/copy';

export const KycScreen: React.FC = () => {
  return (
    <div className="p-4 flex flex-col gap-2">
      <h1 className="text-xl font-extrabold text-tx">{copy.kyc.title}</h1>
    </div>
  );
};
