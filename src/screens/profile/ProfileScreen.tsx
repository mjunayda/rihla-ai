import React from 'react';
import { copy } from '@/copy';

export const ProfileScreen: React.FC = () => {
  return (
    <div className="p-4 flex flex-col gap-2">
      <h1 className="text-xl font-extrabold text-tx">{copy.screens.profile.title}</h1>
      <p className="text-sm text-t2">{copy.screens.profile.subtitle}</p>
    </div>
  );
};
