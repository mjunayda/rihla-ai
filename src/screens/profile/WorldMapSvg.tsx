import React from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { copy } from '@/copy';

export interface WorldMapSvgProps {
  onOpenMap?: () => void;
  className?: string;
}

export const WorldMapSvg: React.FC<WorldMapSvgProps> = ({ onOpenMap, className = '' }) => {
  return (
    <div
      onClick={onOpenMap}
      className={`relative w-full rounded-[18px] bg-sf border border-ln overflow-hidden cursor-pointer group select-none transition-all hover:border-ia/50 ${className}`}
      role="button"
      tabIndex={0}
      aria-label={copy.screens.profile.worldMap.title}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenMap?.();
        }
      }}
    >
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[radial-gradient(circle_at_1px_1px,var(--tx)_1px,transparent_0)] [background-size:16px_16px]" />

      {/* Header bar within map */}
      <div className="flex items-center justify-between p-3.5 pb-1 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-[8px] bg-ia/10 flex items-center justify-center text-ia">
            <MapPin className="w-3.5 h-3.5" />
          </div>
          <span className="text-[13px] font-bold text-tx">
            {copy.screens.profile.worldMap.title}
          </span>
        </div>
        <div className="flex items-center gap-1.5 bg-sb px-2.5 py-1 rounded-full border border-ln text-[11px] font-bold text-ia group-hover:bg-ia group-hover:text-white transition-colors">
          <span>{copy.screens.profile.worldMap.visitedBadge}</span>
          <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Flat World Map SVG (<20KB) with 6 countries filled violet */}
      <div className="w-full aspect-[2.1/1] px-2 pb-2 flex items-center justify-center relative">
        <svg
          viewBox="0 0 1000 480"
          className="w-full h-full text-sb dark:text-sb"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Violet gradient for highlighted visited countries */}
            <linearGradient id="violetCountryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--ia)" />
              <stop offset="100%" stopColor="var(--dot-indigo)" />
            </linearGradient>

            {/* Glowing pin pulse */}
            <filter id="glowPin" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="var(--ia)" floodOpacity="0.8" />
            </filter>
          </defs>

          {/* BACKGROUND CONTINENTS (Neutral / Subtle) */}

          {/* North America */}
          <path
            d="M 120 70 L 160 50 L 220 55 L 260 90 L 280 140 L 230 180 L 190 200 L 180 250 L 160 255 L 145 220 L 110 180 L 90 130 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1.2"
            opacity="0.85"
          />
          {/* Greenland */}
          <path
            d="M 330 40 L 380 35 L 390 70 L 350 90 L 330 65 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1"
            opacity="0.75"
          />

          {/* South America */}
          <path
            d="M 230 255 L 270 260 L 310 290 L 320 340 L 290 410 L 250 440 L 235 390 L 225 320 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1.2"
            opacity="0.85"
          />

          {/* Europe (General outline) */}
          <path
            d="M 440 90 L 490 85 L 530 100 L 520 140 L 480 155 L 450 145 L 435 120 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1.2"
            opacity="0.85"
          />
          {/* British Isles */}
          <path
            d="M 420 95 L 435 90 L 430 120 L 415 115 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1"
            opacity="0.8"
          />

          {/* Africa */}
          <path
            d="M 440 165 L 510 160 L 540 210 L 560 260 L 520 350 L 480 370 L 450 310 L 430 230 L 420 185 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1.2"
            opacity="0.85"
          />
          {/* Madagascar */}
          <path
            d="M 575 320 L 585 325 L 575 360 L 565 350 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1"
            opacity="0.8"
          />

          {/* Northern Asia / Russia */}
          <path
            d="M 535 95 L 610 80 L 720 75 L 820 85 L 860 110 L 810 145 L 720 140 L 610 135 L 550 120 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1.2"
            opacity="0.85"
          />

          {/* Central & East Asia (China, Mongolia, Japan) */}
          <path
            d="M 680 140 L 760 145 L 810 160 L 800 230 L 740 250 L 690 220 L 670 170 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1.2"
            opacity="0.85"
          />
          {/* Japan */}
          <path
            d="M 835 150 L 850 160 L 845 200 L 830 190 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1"
            opacity="0.8"
          />

          {/* India / South Asia subcontinent (surrounding) */}
          <path
            d="M 650 210 L 690 220 L 705 270 L 670 310 L 650 250 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1.2"
            opacity="0.85"
          />

          {/* Australia & Oceania */}
          <path
            d="M 770 320 L 850 310 L 880 360 L 840 410 L 760 390 L 750 350 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1.2"
            opacity="0.85"
          />
          {/* New Zealand */}
          <path
            d="M 900 400 L 915 410 L 895 445 L 885 435 Z"
            fill="currentColor"
            stroke="var(--ln)"
            strokeWidth="1"
            opacity="0.8"
          />

          {/* ========================================================================= */}
          {/* THE 6 VISITED COUNTRIES FILLED VIOLET (SPEC §6 Flow F Requirement)       */}
          {/* ========================================================================= */}

          {/* 1. PAKISTAN (PK) — Home Base */}
          <g id="country-pakistan" className="transition-transform hover:scale-105">
            <path
              d="M 618 190 L 646 182 L 664 205 L 652 235 L 642 248 L 620 240 L 610 218 Z"
              fill="url(#violetCountryGrad)"
              stroke="var(--ia)"
              strokeWidth="2"
            />
            {/* Pulsing home base marker for Lahore / Karachi */}
            <circle cx="642" cy="208" r="4.5" fill="var(--aiq)" filter="url(#glowPin)" />
            <circle cx="642" cy="208" r="7" stroke="var(--aiq)" strokeWidth="1.2" opacity="0.6" className="animate-ping" />
          </g>

          {/* 2. SAUDI ARABIA (SA) — Umrah / Jeddah */}
          <g id="country-saudi-arabia" className="transition-transform hover:scale-105">
            <path
              d="M 536 200 L 576 195 L 596 235 L 578 268 L 542 260 L 530 220 Z"
              fill="url(#violetCountryGrad)"
              stroke="var(--ia)"
              strokeWidth="1.8"
            />
            <circle cx="548" cy="236" r="3.5" fill="var(--soc)" filter="url(#glowPin)" />
          </g>

          {/* 3. UNITED ARAB EMIRATES (AE) — Dubai */}
          <g id="country-uae" className="transition-transform hover:scale-105">
            <path
              d="M 590 222 L 606 220 L 608 234 L 594 238 Z"
              fill="url(#violetCountryGrad)"
              stroke="var(--ia)"
              strokeWidth="1.8"
            />
            <circle cx="600" cy="226" r="3" fill="var(--aiq)" filter="url(#glowPin)" />
          </g>

          {/* 4. TURKEY (TR) — Istanbul / Cappadocia */}
          <g id="country-turkey" className="transition-transform hover:scale-105">
            <path
              d="M 515 152 L 565 148 L 568 168 L 522 172 Z"
              fill="url(#violetCountryGrad)"
              stroke="var(--ia)"
              strokeWidth="1.8"
            />
            <circle cx="530" cy="158" r="3.5" fill="var(--soc)" filter="url(#glowPin)" />
          </g>

          {/* 5. AZERBAIJAN (AZ) — Baku */}
          <g id="country-azerbaijan" className="transition-transform hover:scale-105">
            <path
              d="M 578 152 L 598 150 L 602 165 L 582 168 Z"
              fill="url(#violetCountryGrad)"
              stroke="var(--ia)"
              strokeWidth="1.8"
            />
            <circle cx="592" cy="158" r="3" fill="var(--aiq)" filter="url(#glowPin)" />
          </g>

          {/* 6. THAILAND (TH) — Bangkok */}
          <g id="country-thailand" className="transition-transform hover:scale-105">
            <path
              d="M 726 242 L 744 242 L 742 278 L 734 290 L 728 274 Z"
              fill="url(#violetCountryGrad)"
              stroke="var(--ia)"
              strokeWidth="1.8"
            />
            <circle cx="735" cy="265" r="3" fill="var(--aiq)" filter="url(#glowPin)" />
          </g>

          {/* Connecting flight routes from Home (Lahore PK: 642, 208) */}
          <path
            d="M 642 208 Q 590 216 548 236"
            stroke="var(--ia)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.65"
          />
          <path
            d="M 642 208 Q 620 214 600 226"
            stroke="var(--ia)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.65"
          />
          <path
            d="M 642 208 Q 580 175 530 158"
            stroke="var(--ia)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.65"
          />
          <path
            d="M 642 208 Q 690 230 735 265"
            stroke="var(--ia)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.65"
          />
        </svg>
      </div>

      {/* Footer bar with visited chips */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-sb/60 border-t border-ln text-[11px]">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="font-semibold text-tx">Pakistan</span>
          <span className="text-t3">·</span>
          <span className="font-semibold text-tx">Saudi Arabia</span>
          <span className="text-t3">·</span>
          <span className="font-semibold text-tx">UAE</span>
          <span className="text-t3">·</span>
          <span className="font-semibold text-tx">Turkey</span>
          <span className="text-t3">·</span>
          <span className="text-t3">+2 more</span>
        </div>
        <span className="text-[11px] font-bold text-ia flex-shrink-0 ms-2">
          {copy.screens.profile.worldMap.viewMapAction} →
        </span>
      </div>
    </div>
  );
};
