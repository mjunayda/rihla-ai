import React from 'react';
import { Plus } from 'lucide-react';
import { AvatarGradient } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { copy } from '@/copy';

export interface StoryItem {
  id: string;
  name: string;
  initials: string;
  gradientVariant: AvatarGradient;
  hasUnseen?: boolean;
}

export interface StoryTrayProps {
  stories?: StoryItem[];
  yourStoryLabel?: string;
  onStoryClick?: (id: string) => void;
  onAddStoryClick?: () => void;
  className?: string;
  id?: string;
}

export const StoryTray: React.FC<StoryTrayProps> = ({
  stories = [],
  yourStoryLabel = copy.domain.storyTray.yourStory,
  onStoryClick,
  onAddStoryClick,
  className = '',
  id,
}) => {
  return (
    <div
      id={id}
      className={`flex items-start gap-3.5 overflow-x-auto py-2 px-1 select-none scrollbar-none ${className}`}
      role="region"
      aria-label="Stories tray"
    >
      {/* First slot: "Your story +" */}
      <button
        type="button"
        onClick={onAddStoryClick}
        className="flex flex-col items-center flex-shrink-0 cursor-pointer group focus:outline-none"
        aria-label={yourStoryLabel}
      >
        <div className="relative w-10 h-10 rounded-full bg-sb border-[1.5px] border-dashed border-ia/60 flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95">
          <div className="w-5 h-5 rounded-full bg-grad text-white flex items-center justify-center shadow-xs">
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
        </div>
        <span className="text-[9px] font-bold text-center text-tx truncate max-w-[56px] leading-tight mt-1.5">
          {yourStoryLabel}
        </span>
      </button>

      {/* User stories: 40px ringed avatars + 9px truncated labels */}
      {stories.map((story) => (
        <button
          key={story.id}
          type="button"
          onClick={() => onStoryClick?.(story.id)}
          className="flex flex-col items-center flex-shrink-0 cursor-pointer group focus:outline-none"
          aria-label={`${story.name}'s story`}
        >
          <div className="transition-transform group-hover:scale-105 group-active:scale-95">
            <Avatar
              initials={story.initials}
              size="md"
              gradientVariant={story.gradientVariant}
              story={story.hasUnseen !== false ? 'unseen' : 'seen'}
            />
          </div>
          <span className="text-[9px] font-medium text-center text-t2 truncate max-w-[56px] leading-tight mt-1.5">
            {story.name.split(' ')[0]}
          </span>
        </button>
      ))}
    </div>
  );
};
