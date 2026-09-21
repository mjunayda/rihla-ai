import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, MessageSquare, Plus, Compass } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { LogoMark } from '@/components/domain/LogoMark';
import { StoryTray, StoryItem } from '@/components/domain/StoryTray';
import { PostCard } from '@/components/domain/PostCard';
import { ReportSheet } from '@/components/domain/ReportSheet';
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

  const [isLoading, setIsLoading] = useState(true);
  const [activeStoryUserId, setActiveStoryUserId] = useState<string | null>(null);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [reportingPost, setReportingPost] = useState<Post | null>(null);
  const [showReportToast, setShowReportToast] = useState(false);

  // 600ms skeleton shimmer on first mount per Requirement 4
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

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

            {/* Notifications with red unread dot — navigates to /notifications */}
            <button
              type="button"
              onClick={() => navigate('/notifications')}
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

        {/* Loading Shimmer State (600ms on first mount per Requirement 4) */}
        {isLoading ? (
          <div className="flex flex-col gap-4">
            {[1, 2].map((idx) => (
              <div
                key={`post-skel-${idx}`}
                className="bg-sf rounded-[18px] border border-ln p-3.5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <Skeleton variant="circular" width={40} height={40} />
                  <div className="flex-1 flex flex-col gap-1.5">
                    <Skeleton variant="text" width="40%" height={14} />
                    <Skeleton variant="text" width="25%" height={11} />
                  </div>
                </div>
                <Skeleton
                  variant="rectangular"
                  className="w-full aspect-[4/5] rounded-[14px]"
                />
                <div className="flex flex-col gap-1.5 pt-1">
                  <Skeleton variant="text" width="90%" height={14} />
                  <Skeleton variant="text" width="60%" height={14} />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length > 0 ? (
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
                  onReportClick={() => setReportingPost(post0)}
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
                  onReportClick={() => setReportingPost(post1)}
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
                onReportClick={() => setReportingPost(post)}
              />
            ))}
          </>
        ) : (
          <div className="py-12 flex items-center justify-center">
            <EmptyState
              icon={<Compass className="w-8 h-8 text-ia" />}
              heading={copy.screens.home.emptyHeading}
              body={copy.screens.home.emptyBody}
              cta={
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => navigate('/discover')}
                >
                  {copy.screens.home.emptyCta}
                </Button>
              }
            />
          </div>
        )}
      </div>

      {/* Report Post Sheet */}
      {reportingPost && (
        <ReportSheet
          isOpen={!!reportingPost}
          onClose={() => setReportingPost(null)}
          targetType="post"
          targetTitle={`${reportingPost.author.name} — ${reportingPost.location}, ${reportingPost.country}`}
          onSubmitReport={() => {
            setShowReportToast(true);
          }}
        />
      )}

      {/* Success Toast for Report */}
      <Toast
        isOpen={showReportToast}
        onClose={() => setShowReportToast(false)}
        variant="success"
        message={copy.domain.reportSheet.successToast}
        description={copy.domain.reportSheet.successToastDesc}
      />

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
