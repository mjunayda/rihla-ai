import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, MessageSquare, Plus } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { LogoMark } from '@/components/domain/LogoMark';
import { StoryTray, StoryItem } from '@/components/domain/StoryTray';
import { PostCard } from '@/components/domain/PostCard';
import { BookingReminderCard, JoinRequestCard } from './SystemCards';
import { PostDetailView } from './PostDetailView';
import { ComposerSheet } from './ComposerSheet';
import { StoryViewerModal } from './StoryViewerModal';
import { useFeedStore } from '@/store/useFeedStore';
import { Post } from '@/types';
import { copy } from '@/copy';

const mockStoryTrayItems: StoryItem[] = [
  {
    id: 'user-zara',
    name: 'Zara',
    initials: 'ZK',
    gradientVariant: 'grad-2',
    hasUnseen: true,
  },
  {
    id: 'user-fatima',
    name: 'Fatima',
    initials: 'FA',
    gradientVariant: 'gradient-fuchsia-violet',
    hasUnseen: true,
  },
  {
    id: 'user-imran',
    name: 'Imran',
    initials: 'IT',
    gradientVariant: 'gradient-azure-cyan',
    hasUnseen: true,
  },
  {
    id: 'user-sana',
    name: 'Sana',
    initials: 'SM',
    gradientVariant: 'gradient-indigo-fuchsia',
    hasUnseen: false,
  },
];

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { posts, likedPostIds, bookmarkedPostIds, toggleLike, toggleBookmark } =
    useFeedStore();

  const [activeStoryUserId, setActiveStoryUserId] = useState<string | null>(null);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [showNotificationsToast, setShowNotificationsToast] = useState(false);

  // Deep-link to /rihla with pre-filled message
  const handleBookTrip = (post: Post) => {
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

  // If a post detail is actively selected, show full-screen push view
  if (selectedPostId) {
    return (
      <PostDetailView
        postId={selectedPostId}
        onBack={() => setSelectedPostId(null)}
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx h-full min-h-0 relative">
      {/* Feed AppBar: LogoMark on leading side, actions with notifications (with dot) and messages */}
      <AppBar
        leading={
          <div className="flex items-center ps-0.5">
            <LogoMark size="sm" wordmarkPosition="side" />
          </div>
        }
        showBack={false}
        actions={
          <div className="flex items-center gap-1.5">
            {/* Quick compose button */}
            <button
              type="button"
              onClick={() => setIsComposerOpen(true)}
              aria-label={copy.screens.home.appBar.composeAria}
              className="w-8 h-8 rounded-full bg-sb flex items-center justify-center text-tx hover:text-ia transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>

            {/* Notifications with red unread dot */}
            <button
              type="button"
              onClick={() => setShowNotificationsToast(true)}
              aria-label={copy.screens.home.appBar.notificationsAria}
              className="relative w-8 h-8 rounded-full bg-sb flex items-center justify-center text-tx hover:text-ia transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span
                className="absolute top-1 end-1 w-2 h-2 rounded-full bg-er ring-2 ring-sf"
                aria-hidden="true"
              />
            </button>

            {/* Messages */}
            <button
              type="button"
              onClick={() => navigate('/trips')}
              aria-label={copy.screens.home.appBar.messagesAria}
              className="w-8 h-8 rounded-full bg-sb flex items-center justify-center text-tx hover:text-ia transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
          </div>
        }
      />

      {/* Main Feed Scroll View */}
      <div className="flex-1 overflow-y-auto min-h-0 p-4 flex flex-col gap-4">
        {/* Story Tray */}
        <div className="bg-sf border border-ln rounded-[18px] p-2.5 shadow-xs">
          <StoryTray
            stories={mockStoryTrayItems}
            yourStoryLabel={copy.domain.storyTray.yourStory}
            onStoryClick={(userId) => setActiveStoryUserId(userId)}
            onAddStoryClick={() => setIsComposerOpen(true)}
          />
        </div>

        {/* Feed Posts with Interleaved System Cards */}
        {posts.length > 0 ? (
          <>
            {/* Post 0 */}
            {posts[0] && (() => {
              const post0 = posts[0];
              return (
                <PostCard
                  key={post0.id}
                  post={post0}
                  isLiked={!!likedPostIds[post0.id]}
                  isBookmarked={!!bookmarkedPostIds[post0.id]}
                  onLikeToggle={() => toggleLike(post0.id)}
                  onBookmarkToggle={() => toggleBookmark(post0.id)}
                  onBookTripClick={() => handleBookTrip(post0)}
                  onPostClick={() => setSelectedPostId(post0.id)}
                  onCommentClick={() => setSelectedPostId(post0.id)}
                />
              );
            })()}

            {/* Interleaved System Card 1: Booking reminder */}
            <BookingReminderCard
              onManageClick={() => navigate('/profile')}
            />

            {/* Post 1 */}
            {posts[1] && (() => {
              const post1 = posts[1];
              return (
                <PostCard
                  key={post1.id}
                  post={post1}
                  isLiked={!!likedPostIds[post1.id]}
                  isBookmarked={!!bookmarkedPostIds[post1.id]}
                  onLikeToggle={() => toggleLike(post1.id)}
                  onBookmarkToggle={() => toggleBookmark(post1.id)}
                  onBookTripClick={() => handleBookTrip(post1)}
                  onPostClick={() => setSelectedPostId(post1.id)}
                  onCommentClick={() => setSelectedPostId(post1.id)}
                />
              );
            })()}

            {/* Interleaved System Card 2: Join-request activity */}
            <JoinRequestCard
              onViewClick={() => navigate('/trips')}
            />

            {/* Remaining Posts (Post 2 onwards) */}
            {posts.slice(2).map((post) => (
              <PostCard
                key={post.id}
                post={post}
                isLiked={!!likedPostIds[post.id]}
                isBookmarked={!!bookmarkedPostIds[post.id]}
                onLikeToggle={() => toggleLike(post.id)}
                onBookmarkToggle={() => toggleBookmark(post.id)}
                onBookTripClick={() => handleBookTrip(post)}
                onPostClick={() => setSelectedPostId(post.id)}
                onCommentClick={() => setSelectedPostId(post.id)}
              />
            ))}
          </>
        ) : (
          <div className="py-12 text-center text-t2 text-[14px]">
            {copy.screens.home.emptyBody}
          </div>
        )}
      </div>

      {/* Notifications Toast / Banner if tapped */}
      {showNotificationsToast && (
        <div
          onClick={() => setShowNotificationsToast(false)}
          className="fixed top-16 inset-x-4 z-40 bg-sf border border-ln rounded-[14px] p-3 shadow-lg flex items-center justify-between animate-fade-in"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-er" />
            <span className="text-[12.5px] font-bold text-tx">
              Flight SV-701 check-in opens tomorrow at 08:45 PKT
            </span>
          </div>
          <span className="text-[11px] font-mono text-ia font-bold">DISMISS</span>
        </div>
      )}

      {/* Story Viewer Modal */}
      <StoryViewerModal
        isOpen={!!activeStoryUserId}
        onClose={() => setActiveStoryUserId(null)}
        initialUserId={activeStoryUserId || undefined}
      />

      {/* Composer BottomSheet */}
      <ComposerSheet
        isOpen={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
        onPostCreated={() => {
          // New post prepended to feed; scroll will show it immediately
        }}
      />
    </div>
  );
};
