import React, { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Heart,
  MessageSquare,
  Send,
  Bookmark,
  MapPin,
  Share2,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { useFeedStore } from '@/store/useFeedStore';
import { useSessionStore } from '@/store/useSessionStore';
import { Author } from '@/types';
import { copy } from '@/copy';

export interface PostDetailViewProps {
  postId?: string;
  onBack?: () => void;
}

export const PostDetailView: React.FC<PostDetailViewProps> = ({
  postId: propPostId,
  onBack,
}) => {
  const navigate = useNavigate();
  const params = useParams<{ postId: string }>();
  const activePostId = propPostId || params.postId || 'POST-001';

  const { posts, likedPostIds, bookmarkedPostIds, comments, toggleLike, toggleBookmark, addComment } =
    useFeedStore();
  const { name, handle } = useSessionStore();

  const [commentText, setCommentText] = useState('');
  const commentsEndRef = useRef<HTMLDivElement>(null);

  const post = posts.find((p) => p.id === activePostId) || posts[0];
  const isLiked = post ? !!likedPostIds[post.id] : false;
  const isBookmarked = post ? !!bookmarkedPostIds[post.id] : false;
  const postComments = post ? comments[post.id] || [] : [];

  // Derive current user initials for comment avatar
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'MJ';

  const currentUserAuthor: Author = {
    id: 'user-current',
    name: name || 'Muhammad Junaid',
    handle: handle || '@junaid.travels',
    initials,
    gradientVariant: 'grad-2',
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate('/home');
    }
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !post) return;

    addComment(post.id, commentText, currentUserAuthor);
    setCommentText('');

    setTimeout(() => {
      commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleBookTrip = () => {
    if (!post?.bookableStrip) return;
    const isHunza = post.location.toLowerCase().includes('hunza');
    const isSkardu = post.location.toLowerCase().includes('skardu');
    const prefilledMessage = isHunza
      ? copy.screens.home.bookableStrip.hunzaPrefillQuery
      : isSkardu
      ? copy.screens.home.bookableStrip.skarduPrefillQuery
      : `Flights to ${post.location}?`;

    navigate('/rihla', {
      state: { prefilledMessage },
    });
  };

  if (!post) {
    return (
      <div className="flex-1 flex flex-col bg-bg text-tx">
        <AppBar title={copy.screens.home.postDetail.title} onBack={handleBack} />
        <div className="flex-1 flex items-center justify-center p-4">
          <span className="text-t2 text-[14px]">Post not found.</span>
        </div>
      </div>
    );
  }

  const locationDisplay = `${post.location}, ${post.country}`;

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx h-full min-h-0 relative">
      {/* Top Header */}
      <AppBar
        title={copy.screens.home.postDetail.title}
        showBack={true}
        onBack={handleBack}
        actions={
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => toggleBookmark(post.id)}
              aria-label={copy.domain.postCard.bookmarkAria}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                isBookmarked ? 'text-ia bg-sb' : 'text-t2 hover:text-tx hover:bg-sb'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-ia text-ia' : ''}`} />
            </button>
            <button
              type="button"
              aria-label={copy.screens.home.postDetail.shareAria}
              className="w-8 h-8 rounded-full flex items-center justify-center text-t2 hover:text-tx hover:bg-sb transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        }
      />

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {/* Post Card Block */}
        <div className="p-4 bg-sf border-b border-ln flex flex-col gap-3">
          {/* Author Header */}
          <div className="flex items-center gap-2.5">
            <Avatar
              initials={post.author.initials}
              size="md"
              gradientVariant={post.author.gradientVariant}
              aria-label={post.author.name}
            />
            <div className="flex flex-col">
              <span className="text-[14.5px] font-bold text-tx leading-tight">
                {post.author.name}
              </span>
              <span className="text-[12px] text-t3 font-medium">
                {post.author.handle} · {post.timestamp}
              </span>
            </div>
          </div>

          {/* Scenery Visual */}
          <div className="relative w-full aspect-[4/5] rounded-[16px] overflow-hidden bg-sb flex items-center justify-center">
            {post.imageUrl ? (
              <img
                src={post.imageUrl}
                alt={locationDisplay}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-sb via-rs to-sf relative flex flex-col justify-end">
                <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
                  <svg className="w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="none">
                    <path
                      d="M0 320 L120 220 L240 340 L340 180 L400 260 L400 500 L0 500 Z"
                      fill="var(--ia)"
                      opacity="0.3"
                    />
                    <path
                      d="M40 370 L180 260 L280 370 L380 270 L400 300 L400 500 L0 500 Z"
                      fill="var(--aiq)"
                      opacity="0.25"
                    />
                  </svg>
                </div>
              </div>
            )}

            {/* Bottom Gradient overlay */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Location Tag */}
            <div className="absolute bottom-3.5 start-3.5 flex items-center gap-1.5 text-white drop-shadow-md z-10">
              <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5 text-aiq" />
              </div>
              <span className="text-[13px] font-bold tracking-tight select-none">
                {locationDisplay}
              </span>
            </div>
          </div>

          {/* Full Caption */}
          <p className="text-[14px] text-tx leading-relaxed pt-1">
            <span className="font-bold text-tx me-1.5">{post.author.name}</span>
            {post.caption}
          </p>

          {/* Action Row */}
          <div className="flex items-center gap-5 pt-1">
            {/* Like */}
            <button
              type="button"
              onClick={() => toggleLike(post.id)}
              className={`flex items-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                isLiked ? 'text-er' : 'text-t2 hover:text-tx'
              }`}
              aria-label={copy.domain.postCard.likeAria}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-er text-er' : ''}`} />
              <span className="font-mono tabular-nums">{post.likeCount.toLocaleString()}</span>
            </button>

            {/* Comments count */}
            <div className="flex items-center gap-1.5 text-[13px] font-semibold text-t2">
              <MessageSquare className="w-4 h-4" />
              <span className="font-mono tabular-nums">{post.commentCount.toLocaleString()}</span>
            </div>

            {/* Bookmark */}
            <button
              type="button"
              onClick={() => toggleBookmark(post.id)}
              className={`ms-auto transition-colors p-1 ${
                isBookmarked ? 'text-ia' : 'text-t2 hover:text-tx'
              }`}
              aria-label={copy.domain.postCard.bookmarkAria}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-ia text-ia' : ''}`} />
            </button>
          </div>

          {/* Bookable Strip if present */}
          {post.bookableStrip && (
            <div className="mt-1 bg-sb/90 border border-ln rounded-[12px] p-2.5 flex items-center justify-between gap-2.5">
              <div className="flex flex-col min-w-0">
                <span className="text-[12px] font-bold text-tx truncate">
                  {post.bookableStrip.destination} — from Rs {post.bookableStrip.startingPricePKR.toLocaleString()}
                </span>
                <span className="text-[10.5px] text-t3 font-mono truncate">
                  {post.bookableStrip.route}
                </span>
              </div>
              <Button
                size="sm"
                variant="primary"
                onClick={handleBookTrip}
                className="flex-shrink-0 min-h-[34px] px-3 text-[12px]"
              >
                {post.bookableStrip.ctaText}
              </Button>
            </div>
          )}
        </div>

        {/* Comments Section */}
        <div className="p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-extrabold text-tx">
              {copy.screens.home.postDetail.commentsHeading} ({postComments.length})
            </h3>
          </div>

          {postComments.length === 0 ? (
            <div className="py-6 text-center text-[13px] text-t3">
              {copy.screens.home.postDetail.noCommentsYet}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {postComments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex items-start gap-2.5 p-2.5 bg-sf border border-ln rounded-[14px]"
                >
                  <Avatar
                    initials={comment.author.initials}
                    size="sm"
                    gradientVariant={comment.author.gradientVariant}
                    aria-label={comment.author.name}
                  />
                  <div className="flex flex-col flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[12.5px] font-bold text-tx truncate">
                        {comment.author.name}
                      </span>
                      <span className="text-[10.5px] text-t3 flex-shrink-0">
                        {comment.timestamp}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-t2 leading-relaxed mt-0.5 break-words">
                      {comment.text}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={commentsEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Add-Comment Bar */}
      <form
        onSubmit={handleSendComment}
        className="p-3 bg-sf border-t border-ln flex items-center gap-2.5 flex-shrink-0"
      >
        <Avatar
          initials={initials}
          size="sm"
          gradientVariant="grad-2"
          aria-label={name}
        />

        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder={copy.screens.home.postDetail.addCommentPlaceholder}
          className="flex-1 h-[42px] px-3.5 bg-sb border border-ln rounded-[12px] text-[13px] text-tx placeholder:text-t3 focus:outline-none focus:border-ia focus:ring-1 focus:ring-ia"
        />

        <Button
          type="submit"
          size="sm"
          variant="primary"
          disabled={!commentText.trim()}
          className="min-h-[42px] px-3.5 text-[12.5px]"
        >
          <Send className="w-3.5 h-3.5 me-1" />
          <span>{copy.screens.home.postDetail.postCommentButton}</span>
        </Button>
      </form>
    </div>
  );
};
