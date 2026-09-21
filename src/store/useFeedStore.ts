import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Post, PostComment, Author } from '@/types';
import { mockPosts, mockAuthors } from '@/mocks/posts';

export interface FeedState {
  posts: Post[];
  likedPostIds: Record<string, boolean>;
  bookmarkedPostIds: Record<string, boolean>;
  comments: Record<string, PostComment[]>;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  addComment: (postId: string, text: string, author: Author) => void;
  addPost: (newPost: Post) => void;
  resetFeed: () => void;
}

// Initial mock comments for realism
const initialComments: Record<string, PostComment[]> = {
  'POST-001': [
    {
      id: 'COMM-001',
      postId: 'POST-001',
      author: mockAuthors.FATIMA,
      text: "The golden morning light on Rakaposhi is truly spiritual! Did you hike up towards Eagle's Nest?",
      timestamp: '1h ago',
    },
    {
      id: 'COMM-002',
      postId: 'POST-001',
      author: mockAuthors.IMRAN,
      text: 'Salted walnut tea and freshly baked Phitti bread in Karimabad is unmatched in all of Northern Pakistan.',
      timestamp: '45m ago',
    },
  ],
  'POST-002': [
    {
      id: 'COMM-003',
      postId: 'POST-002',
      author: mockAuthors.SANA,
      text: 'The dunes at Sarfaranga during sunset are other-worldly. The temperature drop is so sudden!',
      timestamp: '2h ago',
    },
    {
      id: 'COMM-004',
      postId: 'POST-002',
      author: mockAuthors.BILAL,
      text: 'Great capture! Did you take the road towards Shigar Valley afterwards?',
      timestamp: '1h ago',
    },
  ],
  'POST-003': [
    {
      id: 'COMM-005',
      postId: 'POST-003',
      author: mockAuthors.AYESHA,
      text: 'The abra ride across Dubai creek is such a nostalgic experience away from the glass skyscrapers.',
      timestamp: '3h ago',
    },
  ],
};

// Initial posts with normalized bookable strips according to SPEC Flow C
const initialPosts: Post[] = mockPosts.map((post) => {
  if (post.id === 'POST-001') {
    return {
      ...post,
      bookableStrip: {
        destination: 'Hunza Valley',
        route: 'ISB → GIL / KHI → GIL',
        startingPricePKR: 18500,
        ctaText: 'See flights',
      },
    };
  }
  if (post.id === 'POST-002') {
    return {
      ...post,
      bookableStrip: {
        destination: 'Skardu Cold Desert',
        route: 'LHE → KDU / ISB → KDU',
        startingPricePKR: 24000,
        ctaText: 'See flights',
      },
    };
  }
  return post;
});

export const useFeedStore = create<FeedState>()(
  persist(
    (set) => ({
      posts: initialPosts,
      likedPostIds: {},
      bookmarkedPostIds: {},
      comments: initialComments,

      toggleLike: (postId: string) => {
        set((state) => {
          const isCurrentlyLiked = !!state.likedPostIds[postId];
          const newLiked = !isCurrentlyLiked;
          const updatedLikedPostIds = {
            ...state.likedPostIds,
            [postId]: newLiked,
          };

          const updatedPosts = state.posts.map((p) => {
            if (p.id === postId) {
              return {
                ...p,
                likeCount: newLiked ? p.likeCount + 1 : Math.max(0, p.likeCount - 1),
              };
            }
            return p;
          });

          return {
            likedPostIds: updatedLikedPostIds,
            posts: updatedPosts,
          };
        });
      },

      toggleBookmark: (postId: string) => {
        set((state) => ({
          bookmarkedPostIds: {
            ...state.bookmarkedPostIds,
            [postId]: !state.bookmarkedPostIds[postId],
          },
        }));
      },

      addComment: (postId: string, text: string, author: Author) => {
        const newComment: PostComment = {
          id: `COMM-${Date.now()}`,
          postId,
          author,
          text: text.trim(),
          timestamp: 'Just now',
        };

        set((state) => {
          const currentPostComments = state.comments[postId] || [];
          const updatedComments = {
            ...state.comments,
            [postId]: [...currentPostComments, newComment],
          };

          const updatedPosts = state.posts.map((p) => {
            if (p.id === postId) {
              return {
                ...p,
                commentCount: p.commentCount + 1,
              };
            }
            return p;
          });

          return {
            comments: updatedComments,
            posts: updatedPosts,
          };
        });
      },

      addPost: (newPost: Post) => {
        set((state) => ({
          posts: [newPost, ...state.posts],
        }));
      },

      resetFeed: () => {
        set({
          posts: initialPosts,
          likedPostIds: {},
          bookmarkedPostIds: {},
          comments: initialComments,
        });
      },
    }),
    {
      name: 'rihla-feed',
    }
  )
);
