import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { copy } from '@/copy';
import { Sparkles, Plane, ShieldCheck, Users, ArrowRight, Compass } from 'lucide-react';

export const ValueCarouselScreen: React.FC = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'slide-1',
      headline: copy.screens.carousel.slide1.headline,
      body: copy.screens.carousel.slide1.body,
      icon: Plane,
      badge: 'AI Flight Agent',
      accentColor: 'from-[#883BF9]/25 via-[#2F87F3]/15 to-[#03F7EC]/20',
      tagline: 'Autonomous Flight Booking',
    },
    {
      id: 'slide-2',
      headline: copy.screens.carousel.slide2.headline,
      body: copy.screens.carousel.slide2.body,
      icon: ShieldCheck,
      badge: 'Verified Holds',
      accentColor: 'from-[#03F7EC]/20 via-[#2F87F3]/20 to-[#883BF9]/25',
      tagline: 'Real-time PKR Quotes',
    },
    {
      id: 'slide-3',
      headline: copy.screens.carousel.slide3.headline,
      body: copy.screens.carousel.slide3.body,
      icon: Users,
      badge: 'Connected Travel',
      accentColor: 'from-[#F75AF7]/25 via-[#883BF9]/20 to-[#512DF9]/25',
      tagline: 'Shared Group Journeys',
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      navigate('/auth/role');
    }
  };

  const handleSkip = () => {
    navigate('/auth/role');
  };

  const activeSlideData = (slides[currentSlide] ?? slides[0])!;
  const IconComponent = activeSlideData.icon;

  return (
    <div className="w-full min-h-screen bg-bg text-tx flex justify-center selection:bg-ia/20">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col justify-between px-4 pt-4 pb-8 relative">
        {/* Top bar with Skip button */}
        <div className="w-full flex items-center justify-between min-h-[44px]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-ia animate-pulse" />
            <span className="text-[12px] font-mono tracking-wider text-t3 uppercase font-semibold">
              Rihla AI
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="text-[13px] font-semibold text-t2 hover:text-tx px-2.5 py-1 rounded-full transition-colors min-h-[34px] flex items-center cursor-pointer"
          >
            {copy.screens.carousel.skip}
          </button>
        </div>

        {/* Carousel Visual Illustration Block */}
        <div className="w-full flex-1 flex flex-col justify-center items-center py-4">
          <div className="w-full relative aspect-[4/3.2] max-h-[260px] rounded-[22px] bg-sf border border-ln p-6 flex flex-col items-center justify-center overflow-hidden shadow-sm">
            {/* Ambient animated gradient backdrop */}
            <div
              className={`absolute inset-0 bg-gradient-to-tr ${activeSlideData.accentColor} opacity-70 transition-all duration-500`}
            />

            {/* Subtle background circular ring geometry */}
            <div className="absolute w-44 h-44 rounded-full border border-ln/60 animate-[spin_40s_linear_infinite] pointer-events-none" />
            <div className="absolute w-60 h-60 rounded-full border border-dashed border-ln/40 pointer-events-none" />

            {/* Central Graphic Container */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-2xl bg-sf/80 backdrop-blur-md border border-ln flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-105">
                <IconComponent className="w-10 h-10 text-ia" />
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sf/90 border border-ln backdrop-blur-sm shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-aiq" />
                <span className="text-[11.5px] font-bold text-tx tracking-wide">
                  {activeSlideData.badge}
                </span>
              </div>
            </div>

            {/* Floating micro indicators */}
            {currentSlide === 0 && (
              <div className="absolute bottom-3 start-4 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sf/90 border border-ln text-[11px] font-mono text-t2 shadow-sm">
                <Compass className="w-3 h-3 text-ia" />
                <span>KHI ➔ JED · LHE ➔ DXB</span>
              </div>
            )}
            {currentSlide === 1 && (
              <div className="absolute bottom-3 start-4 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sf/90 border border-ln text-[11px] font-mono text-ok font-semibold shadow-sm">
                <ShieldCheck className="w-3 h-3 text-ok" />
                <span>PKR 0 Hidden Fees</span>
              </div>
            )}
            {currentSlide === 2 && (
              <div className="absolute bottom-3 start-4 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sf/90 border border-ln text-[11px] font-mono text-soc font-semibold shadow-sm">
                <Users className="w-3 h-3 text-soc" />
                <span>4 Seats · Split 25%</span>
              </div>
            )}
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2 mt-6 mb-4">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === idx
                    ? 'w-7 bg-gradient-to-r from-ia to-aiq'
                    : 'w-2 bg-ln hover:bg-ls'
                }`}
              />
            ))}
          </div>

          {/* Headline & Body Text */}
          <div className="w-full text-center px-2 min-h-[110px] flex flex-col justify-start">
            <h1 className="text-[24px] font-extrabold text-tx tracking-tight leading-tight mb-2.5 transition-opacity duration-300">
              {activeSlideData.headline}
            </h1>
            <p className="text-[14px] text-t2 font-medium leading-relaxed max-w-[320px] mx-auto transition-opacity duration-300">
              {activeSlideData.body}
            </p>
          </div>
        </div>

        {/* Action Button Section */}
        <div className="w-full flex flex-col gap-3">
          {currentSlide === slides.length - 1 ? (
            <Button
              id="carousel-get-started-btn"
              variant="primary"
              size="lg"
              onClick={handleNext}
              className="w-full"
            >
              <span className="flex items-center justify-center gap-2">
                {copy.screens.carousel.getStarted}
                <ArrowRight className="w-4 h-4" />
              </span>
            </Button>
          ) : (
            <div className="w-full flex items-center gap-3">
              <Button
                id="carousel-skip-btn"
                variant="neutral"
                size="lg"
                onClick={handleSkip}
                className="w-1/3"
              >
                {copy.screens.carousel.skip}
              </Button>
              <Button
                id="carousel-next-btn"
                variant="primary"
                size="lg"
                onClick={handleNext}
                className="flex-1"
              >
                <span className="flex items-center justify-center gap-2">
                  {copy.screens.carousel.next}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
