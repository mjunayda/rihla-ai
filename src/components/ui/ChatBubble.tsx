import React from 'react';

export type ChatRole = 'user' | 'agent' | 'ai';

export interface ChatBubbleProps {
  role: ChatRole;
  content: React.ReactNode;
  timestamp?: string;
  className?: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  role,
  content,
  timestamp,
  className = '',
}) => {
  const isUser = role === 'user';

  return (
    <div
      className={`flex flex-col ${isUser ? 'items-end ms-auto' : 'items-start me-auto'} max-w-[82%] ${className}`}
    >
      <div
        className={`px-4 py-2.5 text-[14.5px] leading-relaxed select-text ${
          isUser
            ? 'bg-grad text-white rounded-[18px] rounded-ee-[6px] shadow-brand'
            : 'bg-sb text-tx border border-ln rounded-[18px] rounded-es-[6px]'
        }`}
      >
        {content}
      </div>

      {timestamp && (
        <span className="text-[11px] font-medium text-t3 mt-1 px-1 select-none">
          {timestamp}
        </span>
      )}
    </div>
  );
};
