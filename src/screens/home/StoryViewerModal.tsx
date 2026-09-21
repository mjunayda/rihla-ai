import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Heart, Send, MapPin } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { AvatarGradient } from '@/types';
import { copy } from '@/copy';

export interface StorySlide {
  id: string;
  location: string;
  country: string;
  caption: string;
  gradientClass: string;
  svgPath: string;
  timestamp: string;
}

export interface UserStory {
  userId: string;
  authorName: string;
  initials: string;
  gradientVariant: AvatarGradient;
  slides: StorySlide[];
}

const mockStoryData: UserStory[] = [
  {
    userId: 'user-zara',
    authorName: 'Zara Khan',
    initials: 'ZK',
    gradientVariant: 'grad-2',
    slides: [
      {
        id: 'zara-1',
        location: 'Hunza Valley',
        country: 'Pakistan',
        caption: 'Golden apricot trees glowing under Rakaposhi peak at sunrise 🍂🏔️',
        gradientClass: 'from-amber-600/70 via-purple-700/70 to-indigo-950/90',
        svgPath: 'M0 320 L120 220 L240 340 L340 180 L400 260 L400 500 L0 500 Z',
        timestamp: '2h ago',
      },
      {
        id: 'zara-2',
        location: 'Hussaini Bridge',
        country: 'Pakistan',
        caption: 'Suspension bridge walk over the turquoise glacial river! 🌉',
        gradientClass: 'from-teal-600/70 via-indigo-700/70 to-slate-950/90',
        svgPath: 'M0 340 L160 250 L260 360 L380 230 L400 300 L400 500 L0 500 Z',
        timestamp: '1h ago',
      },
    ],
  },
  {
    userId: 'user-fatima',
    authorName: 'Fatima Ahmed',
    initials: 'FA',
    gradientVariant: 'gradient-fuchsia-violet',
    slides: [
      {
        id: 'fatima-1',
        location: 'Al Seef, Dubai',
        country: 'United Arab Emirates',
        caption: 'Cardamom tea and oud aromas along the historic creek souk ☕️✨',
        gradientClass: 'from-fuchsia-600/70 via-purple-800/70 to-slate-950/90',
        svgPath: 'M0 300 L100 210 L220 330 L320 240 L400 290 L400 500 L0 500 Z',
        timestamp: '3h ago',
      },
      {
        id: 'fatima-2',
        location: 'Dubai Creek Abra',
        country: 'United Arab Emirates',
        caption: '1 AED boat ride at sunset towards Deira old town ⛵️',
        gradientClass: 'from-pink-600/70 via-blue-800/70 to-indigo-950/90',
        svgPath: 'M0 310 L140 230 L270 340 L360 210 L400 280 L400 500 L0 500 Z',
        timestamp: '2h ago',
      },
    ],
  },
  {
    userId: 'user-imran',
    authorName: 'Imran Tariq',
    initials: 'IT',
    gradientVariant: 'gradient-azure-cyan',
    slides: [
      {
        id: 'imran-1',
        location: 'Sarfaranga Desert, Skardu',
        country: 'Pakistan',
        caption: 'Sub-zero sand dunes framed by Karakoram glacial giants ❄️🏔️',
        gradientClass: 'from-sky-500/70 via-blue-700/70 to-slate-950/90',
        svgPath: 'M0 340 L160 250 L260 360 L380 230 L400 300 L400 500 L0 500 Z',
        timestamp: '4h ago',
      },
      {
        id: 'imran-2',
        location: 'Shangrila Lake',
        country: 'Pakistan',
        caption: 'Glass-calm water mirroring the iconic red pagoda roofs ⛩️',
        gradientClass: 'from-teal-500/70 via-cyan-700/70 to-indigo-950/90',
        svgPath: 'M0 320 L120 220 L240 340 L340 180 L400 260 L400 500 L0 500 Z',
        timestamp: '3h ago',
      },
    ],
  },
  {
    userId: 'user-sana',
    authorName: 'Sana Malik',
    initials: 'SM',
    gradientVariant: 'gradient-indigo-fuchsia',
    slides: [
      {
        id: 'sana-1',
        location: 'Hagia Sophia, Istanbul',
        country: 'Turkey',
        caption: 'Morning call to prayer echoing through autumn fog 🕌🕊️',
        gradientClass: 'from-indigo-600/70 via-purple-700/70 to-slate-950/90',
        svgPath: 'M0 300 L130 190 L250 310 L370 190 L400 270 L400 500 L0 500 Z',
        timestamp: '6h ago',
      },
      {
        id: 'sana-2',
        location: 'Bosphorus Strait',
        country: 'Turkey',
        caption: 'Simit with çay watching the Karaköy ferries glide by ⛴️',
        gradientClass: 'from-violet-600/70 via-fuchsia-800/70 to-slate-950/90',
        svgPath: 'M0 310 L140 230 L270 340 L360 210 L400 280 L400 500 L0 500 Z',
        timestamp: '5h ago',
      },
    ],
  },
];

export interface StoryViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialUserId?: string;
}

const SLIDE_DURATION_MS = 4000;

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({
  isOpen,
  onClose,
  initialUserId,
}) => {
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0); // 0 to 100
  const [isLiked, setIsLiked] = useState(false);
  const [replyText, setReplyText] = useState('');

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  // Set initial story index when opened
  useEffect(() => {
    if (isOpen) {
      if (initialUserId) {
        const foundIndex = mockStoryData.findIndex((u) => u.userId === initialUserId);
        if (foundIndex !== -1) {
          setCurrentUserIndex(foundIndex);
          setCurrentSlideIndex(0);
          setSlideProgress(0);
          setIsLiked(false);
          setReplyText('');
          return;
        }
      }
      setCurrentUserIndex(0);
      setCurrentSlideIndex(0);
      setSlideProgress(0);
      setIsLiked(false);
      setReplyText('');
    }
  }, [isOpen, initialUserId]);

  const activeUser = mockStoryData[currentUserIndex] || mockStoryData[0];
  const activeSlide = activeUser?.slides[currentSlideIndex] || activeUser?.slides[0];

  const handleNext = useCallback(() => {
    if (!activeUser) return;
    setSlideProgress(0);
    setIsLiked(false);

    if (currentSlideIndex < activeUser.slides.length - 1) {
      // Advance to next slide in current user story
      setCurrentSlideIndex((prev) => prev + 1);
    } else if (currentUserIndex < mockStoryData.length - 1) {
      // Advance to next user story
      setCurrentUserIndex((prev) => prev + 1);
      setCurrentSlideIndex(0);
    } else {
      // Completed all stories
      onClose();
    }
  }, [currentSlideIndex, currentUserIndex, activeUser, onClose]);

  const handlePrev = useCallback(() => {
    setSlideProgress(0);
    setIsLiked(false);

    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    } else if (currentUserIndex > 0) {
      const prevUser = mockStoryData[currentUserIndex - 1];
      if (prevUser) {
        setCurrentUserIndex((prev) => prev - 1);
        setCurrentSlideIndex(prevUser.slides.length - 1);
      }
    }
  }, [currentSlideIndex, currentUserIndex]);

  // Auto-advance progress timer
  useEffect(() => {
    if (!isOpen || !activeSlide) return;

    startTimeRef.current = Date.now();

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const progress = Math.min(100, (elapsed / SLIDE_DURATION_MS) * 100);
      setSlideProgress(progress);

      if (elapsed >= SLIDE_DURATION_MS) {
        window.clearInterval(interval);
        handleNext();
      }
    }, 40);

    timerRef.current = interval;

    return () => {
      window.clearInterval(interval);
    };
  }, [isOpen, currentUserIndex, currentSlideIndex, activeSlide, handleNext]);

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'Space') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!isOpen || !activeUser || !activeSlide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Background Visual representation */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${activeSlide.gradientClass} flex flex-col justify-end`}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-40 mix-blend-screen pointer-events-none"
          viewBox="0 0 400 500"
          preserveAspectRatio="none"
        >
          <path d={activeSlide.svgPath} fill="var(--sf)" opacity="0.6" />
        </svg>

        {/* Top and bottom subtle dark scrims for legibility */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
      </div>

      {/* Top Section: Segmented Progress Bars + Author Header */}
      <div className="relative z-20 px-4 pt-3 pb-2 flex flex-col gap-2.5">
        {/* Progress Bar Segments */}
        <div className="flex items-center gap-1.5 w-full">
          {activeUser.slides.map((slide, idx) => {
            let widthPercent = 0;
            if (idx < currentSlideIndex) {
              widthPercent = 100;
            } else if (idx === currentSlideIndex) {
              widthPercent = slideProgress;
            }

            return (
              <div
                key={slide.id}
                className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-white rounded-full transition-all duration-75 ease-linear"
                  style={{ width: `${widthPercent}%` }}
                />
              </div>
            );
          })}
        </div>

        {/* Author Info & Close Button */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <Avatar
              initials={activeUser.initials}
              size="sm"
              gradientVariant={activeUser.gradientVariant}
              aria-label={activeUser.authorName}
            />
            <div className="flex flex-col">
              <span className="text-[14px] font-bold text-white drop-shadow-sm leading-tight">
                {activeUser.authorName}
              </span>
              <span className="text-[11px] text-white/80 font-medium">
                {activeSlide.timestamp}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.screens.home.storyViewer.closeAria}
            className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 active:scale-95 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Interactive Tap Zones: Left (back) & Right (forward) */}
      <div className="relative z-10 flex-1 flex">
        <div
          className="w-1/3 h-full cursor-pointer"
          onClick={handlePrev}
          aria-label={copy.screens.home.storyViewer.tapPreviousAria}
        />
        <div
          className="w-2/3 h-full cursor-pointer"
          onClick={handleNext}
          aria-label={copy.screens.home.storyViewer.tapNextAria}
        />
      </div>

      {/* Bottom Section: Location Tag + Caption + Reply Input */}
      <div className="relative z-20 px-4 pb-[calc(env(safe-area-inset-bottom,16px)+16px)] flex flex-col gap-3">
        {/* Location badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-[12px] font-bold self-start drop-shadow-md">
          <MapPin className="w-3.5 h-3.5 text-aiq" />
          <span>
            {activeSlide.location}, {activeSlide.country}
          </span>
        </div>

        {/* Caption */}
        <p className="text-[15px] font-medium text-white drop-shadow-md leading-relaxed">
          {activeSlide.caption}
        </p>

        {/* Quick Reply & Reaction Bar */}
        <div className="flex items-center gap-2.5 pt-1">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder={copy.screens.home.storyViewer.replyPlaceholder}
            className="flex-1 h-[42px] px-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white placeholder:text-white/60 text-[13px] focus:outline-none focus:border-white focus:bg-white/30"
          />

          {replyText.trim() ? (
            <button
              type="button"
              onClick={() => setReplyText('')}
              aria-label={copy.screens.home.storyViewer.sendReplyAria}
              className="w-10 h-10 rounded-full bg-grad text-white flex items-center justify-center active:scale-95 transition-transform"
            >
              <Send className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsLiked(!isLiked)}
              aria-label={copy.screens.home.storyViewer.likeAria}
              className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all active:scale-95 ${
                isLiked ? 'bg-er text-white' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-white' : ''}`} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
