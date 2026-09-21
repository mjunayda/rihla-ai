import React, { useState } from 'react';
import { Heart, MessageSquare, Send, Bookmark, MapPin, MoreHorizontal } from 'lucide-react';
import { Post, AvatarGradient } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { copy } from '@/copy';

export interface PostCardProps {
  post?: Post;
  authorName?: string;
  authorHandle?: string;
  authorInitials?: string;
  authorGradient?: AvatarGradient;
  location?: string;
  country?: string;
  caption?: string;
  imageUrl?: string;
  likeCount?: number;
  commentCount?: number;
  timestamp?: string;
  bookableStrip?: {
    destination: string;
    route: string;
    startingPricePKR: number;
    ctaText: string;
  };
  isLiked?: boolean;
  isBookmarked?: boolean;
  onLikeToggle?: (isLiked: boolean) => void;
  onCommentClick?: () => void;
  onShareClick?: () => void;
  onBookmarkToggle?: (isBookmarked: boolean) => void;
  onBookTripClick?: () => void;
  onPostClick?: () => void;
  onReportClick?: () => void;
  className?: string;
  id?: string;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  authorName = post?.author.name ?? 'Zara Khan',
  authorHandle = post?.author.handle ?? '@zara.explores',
  authorInitials = post?.author.initials ?? 'ZK',
  authorGradient = post?.author.gradientVariant ?? 'grad-2',
  location = post?.location ?? 'Hunza',
  country = post?.country ?? 'Pakistan',
  caption = post?.caption ??
    'Golden autumn arrived at Karimabad early this morning. The apricot orchards are fiery orange against the snow-capped peak of Rakaposhi (7,788m).',
  imageUrl = post?.imageUrl,
  likeCount = post?.likeCount ?? 428,
  commentCount = post?.commentCount ?? 36,
  timestamp = post?.timestamp ?? '2h ago',
  bookableStrip = post?.bookableStrip,
  isLiked: controlledLiked,
  isBookmarked: controlledBookmarked,
  onLikeToggle,
  onCommentClick,
  onShareClick,
  onBookmarkToggle,
  onBookTripClick,
  onPostClick,
  onReportClick,
  className = '',
  id,
}) => {
  const [internalLiked, setInternalLiked] = useState(false);
  const [internalBookmarked, setInternalBookmarked] = useState(false);

  const isLiked = controlledLiked !== undefined ? controlledLiked : internalLiked;
  const isBookmarked = controlledBookmarked !== undefined ? controlledBookmarked : internalBookmarked;

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextLiked = !isLiked;
    if (controlledLiked === undefined) {
      setInternalLiked(nextLiked);
    }
    onLikeToggle?.(nextLiked);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextBookmarked = !isBookmarked;
    if (controlledBookmarked === undefined) {
      setInternalBookmarked(nextBookmarked);
    }
    onBookmarkToggle?.(nextBookmarked);
  };

  const locationDisplay = `${location}, ${country}`;

  return (
    <article
      id={id}
      className={`bg-sf rounded-[18px] border border-ln p-3.5 flex flex-col gap-3 ${className}`}
    >
      {/* Header: Avatar, Name + Handle, Timestamp, ⋯ */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Avatar
            initials={authorInitials}
            size="md"
            gradientVariant={authorGradient}
            aria-label={authorName}
          />
          <div className="flex flex-col">
            <span className="text-[14px] font-bold text-tx leading-tight">{authorName}</span>
            <span className="text-[11.5px] text-t3 font-medium">
              {authorHandle} · {timestamp}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReportClick?.();
          }}
          className="w-8 h-8 rounded-full flex items-center justify-center text-t3 hover:text-tx hover:bg-sb transition-colors cursor-pointer"
          aria-label={copy.domain.postCard.moreOptionsAria}
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* 4:5 Image Area with bottom gradient + location overlay */}
      <div
        onClick={onPostClick}
        className={`relative w-full aspect-[4/5] rounded-[14px] overflow-hidden bg-sb flex items-center justify-center ${
          onPostClick ? 'cursor-pointer active:opacity-95 transition-opacity' : ''
        }`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={locationDisplay}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          /* Rich thematic scenery representation for prototype */
          <div className="w-full h-full bg-gradient-to-br from-sb via-rs to-sf relative flex flex-col justify-end">
            {/* Background geometric mountain contours */}
            <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="none">
                <path d="M0 320 L120 220 L240 340 L340 180 L400 260 L400 500 L0 500 Z" fill="var(--ia)" opacity="0.3" />
                <path d="M40 370 L180 260 L280 370 L380 270 L400 300 L400 500 L0 500 Z" fill="var(--aiq)" opacity="0.25" />
              </svg>
            </div>
          </div>
        )}

        {/* Bottom gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Location overlay at bottom-start */}
        <div className="absolute bottom-3.5 start-3.5 flex items-center gap-1.5 text-white drop-shadow-md z-10">
          <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
            <MapPin className="w-3.5 h-3.5 text-aiq" />
          </div>
          <span className="text-[13px] font-bold tracking-tight select-none">
            {locationDisplay}
          </span>
        </div>
      </div>

      {/* Caption */}
      <p
        onClick={onPostClick}
        className={`text-[13.5px] text-tx leading-relaxed ${
          onPostClick ? 'cursor-pointer' : ''
        }`}
      >
        <span className="font-bold text-tx me-1">{authorName}</span>
        {caption}
      </p>

      {/* Action Row: heart/comment/share, bookmark at end */}
      <div className="flex items-center gap-4 pt-1">
        {/* Like */}
        <button
          type="button"
          onClick={handleLike}
          className={`flex items-center gap-1.5 text-[12.5px] font-semibold transition-colors ${
            isLiked ? 'text-er' : 'text-t2 hover:text-tx'
          }`}
          aria-label={copy.domain.postCard.likeAria}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-er text-er' : ''}`} />
          <span className="font-mono tabular-nums">{likeCount.toLocaleString()}</span>
        </button>

        {/* Comment */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCommentClick ? onCommentClick() : onPostClick?.();
          }}
          className="flex items-center gap-1.5 text-[12.5px] font-semibold text-t2 hover:text-tx transition-colors"
          aria-label={copy.domain.postCard.commentAria}
        >
          <MessageSquare className="w-4 h-4" />
          <span className="font-mono tabular-nums">{commentCount.toLocaleString()}</span>
        </button>

        {/* Share */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onShareClick?.();
          }}
          className="text-t2 hover:text-tx transition-colors p-1"
          aria-label={copy.domain.postCard.shareAria}
        >
          <Send className="w-4 h-4" />
        </button>

        {/* Bookmark at end */}
        <button
          type="button"
          onClick={handleBookmark}
          className={`ms-auto transition-colors p-1 ${
            isBookmarked ? 'text-ia' : 'text-t2 hover:text-tx'
          }`}
          aria-label={copy.domain.postCard.bookmarkAria}
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-ia text-ia' : ''}`} />
        </button>
      </div>

      {/* Optional "Book a trip here" strip CTA */}
      {bookableStrip && (
        <div className="mt-1 bg-sb/90 border border-ln rounded-[12px] p-2.5 flex items-center justify-between gap-2.5">
          <div className="flex flex-col min-w-0">
            <span className="text-[12px] font-bold text-tx truncate">
              {bookableStrip.destination} — from Rs {bookableStrip.startingPricePKR.toLocaleString()}
            </span>
            <span className="text-[10.5px] text-t3 font-mono truncate">
              {bookableStrip.route}
            </span>
          </div>
          <Button
            size="sm"
            variant="primary"
            onClick={(e) => {
              e.stopPropagation();
              onBookTripClick?.();
            }}
            className="flex-shrink-0 min-h-[34px] px-3 text-[12px]"
          >
            {bookableStrip.ctaText}
          </Button>
        </div>
      )}
    </article>
  );
};
