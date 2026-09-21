import React from 'react';
import { copy } from '@/copy';

export const AuthScreen: React.FC = () => {
  return (
    <div className="p-4 flex flex-col gap-2">
      <h1 className="text-xl font-extrabold text-tx">{copy.auth.welcome}</h1>
    </div>
  );
};
