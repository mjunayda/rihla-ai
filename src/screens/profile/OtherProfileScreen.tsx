import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Star,
  Compass,
  MessageCircle,
  UserPlus,
  UserCheck,
  Plane,
  Calendar,
  Grid,
  ListFilter,
  Users,
  MoreHorizontal,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Avatar } from '@/components/ui/Avatar';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { Segmented } from '@/components/ui/Segmented';
import { WorldMapSvg } from './WorldMapSvg';
import { RouteRail } from '@/components/domain/RouteRail';
import { ReportSheet } from '@/components/domain/ReportSheet';
import { copy } from '@/copy';

export const OtherProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isFollowing, setIsFollowing] = useState(false);
  const [tripsTab, setTripsTab] = useState<'grid' | 'timeline'>('grid');
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [showReportToast, setShowReportToast] = useState(false);

  const zaraTrips = [
    {
      id: 'zara-trip-1',
      title: 'Ottoman Heritage & Bosphorus Sail',
      destination: 'Istanbul, Turkey',
      dates: '18 Sep – 24 Sep 2026',
      role: 'Host · 4 pax',
      origin: { code: 'LHE', name: 'Lahore Allama Iqbal', time: '06:10' },
      destinationStop: { code: 'IST', name: 'Istanbul Airport', time: '13:15' },
      gradient: 'from-purple-900 via-indigo-900 to-fuchsia-900',
      tag: 'Group Trip',
    },
    {
      id: 'zara-trip-2',
      title: 'Autumn Foliage Expedition: Hunza & Passu',
      destination: 'Hunza Valley, Pakistan',
      dates: '24 Oct – 31 Oct 2026',
      role: 'Member · 6 pax',
      origin: { code: 'ISB', name: 'Islamabad Intl', time: '07:30' },
      destinationStop: { code: 'GIL', name: 'Gilgit Airport', time: '08:35' },
      gradient: 'from-amber-900 via-orange-950 to-rose-950',
      tag: 'Road & Hike',
    },
    {
      id: 'zara-trip-3',
      title: 'Cappadocia Sunrise Hot-Air Balloon Trail',
      destination: 'Göreme, Turkey',
      dates: '02 Jun – 07 Jun 2025',
      role: 'Solo Trek',
      origin: { code: 'IST', name: 'Istanbul Grand', time: '09:00' },
      destinationStop: { code: 'NAV', name: 'Nevşehir Kapadokya', time: '10:15' },
      gradient: 'from-blue-900 via-indigo-950 to-cyan-950',
      tag: 'Completed',
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-bg h-full min-h-screen">
      <AppBar
        title={copy.screens.profile.otherUser.zaraName}
        subtitle={copy.screens.profile.otherUser.zaraHandle}
        showBack={true}
        onBack={() => navigate(-1)}
        actions={[
          {
            id: 'more-options',
            icon: <MoreHorizontal className="w-4 h-4" />,
            label: 'More options',
            onClick: () => setIsReportOpen(true),
          },
        ]}
      />

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* TRAVEL-LED HEADER PER SPEC */}
        <div className="w-full bg-sf border border-ln rounded-[24px] p-4 flex flex-col gap-4 shadow-sm">
          {/* Top user row */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <Avatar
                initials="ZK"
                size={78}
                gradientVariant="grad-2"
                storyRing="unseen"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h1 className="text-[20px] font-extrabold text-tx leading-tight">
                    {copy.screens.profile.otherUser.zaraName}
                  </h1>
                  <Pill variant="brand" className="text-[9.5px] font-bold">
                    <ShieldCheck className="w-3 h-3 me-0.5 inline" />
                    VERIFIED
                  </Pill>
                </div>
                <span className="text-[13px] font-medium text-t3">
                  {copy.screens.profile.otherUser.zaraHandle}
                </span>
                <span className="text-[11.5px] font-semibold text-ia mt-0.5 flex items-center gap-1">
                  <Compass className="w-3 h-3 inline" />
                  Karakoram & Central Asia Lead
                </span>
              </div>
            </div>
          </div>

          {/* Bio text */}
          <p className="text-[13.5px] text-t2 leading-relaxed">
            {copy.screens.profile.otherUser.zaraBio}
          </p>

          {/* Action Buttons: Follow / Following & Message */}
          <div className="flex items-center gap-2 pt-1">
            <Button
              variant={isFollowing ? 'neutral' : 'primary'}
              size="md"
              className="flex-1 text-[14px] font-bold"
              onClick={() => setIsFollowing(!isFollowing)}
            >
              {isFollowing ? (
                <>
                  <UserCheck className="w-4 h-4 me-1.5 text-ok" />
                  {copy.screens.profile.social.followingBtn}
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 me-1.5" />
                  {copy.screens.profile.social.followBtn}
                </>
              )}
            </Button>
            <Button
              variant="secondary"
              size="md"
              className="px-4 text-[14px] font-bold"
            >
              <MessageCircle className="w-4 h-4 me-1.5" />
              {copy.screens.profile.social.messageBtn}
            </Button>
          </div>

          {/* STATS ROW (Countries, Cities, Total Distance) */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-ln">
            <div className="flex flex-col items-center justify-center p-2.5 rounded-[14px] bg-sb/60 border border-ln">
              <span className="font-mono text-[22px] font-extrabold text-tx tabular-nums leading-none">
                11
              </span>
              <span className="text-[11px] font-bold text-t3 uppercase tracking-wider mt-1">
                {copy.screens.profile.stats.countries}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2.5 rounded-[14px] bg-sb/60 border border-ln">
              <span className="font-mono text-[22px] font-extrabold text-tx tabular-nums leading-none">
                28
              </span>
              <span className="text-[11px] font-bold text-t3 uppercase tracking-wider mt-1">
                {copy.screens.profile.stats.cities}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2.5 rounded-[14px] bg-sb/60 border border-ln">
              <div className="flex items-baseline gap-0.5">
                <span className="font-mono text-[20px] font-extrabold text-tx tabular-nums leading-none">
                  58,900
                </span>
                <span className="text-[10px] font-mono text-t3">km</span>
              </div>
              <span className="text-[11px] font-bold text-t3 uppercase tracking-wider mt-1">
                {copy.screens.profile.stats.distance}
              </span>
            </div>
          </div>

          {/* INLINE FLAT SVG WORLD MAP (<20KB) */}
          <WorldMapSvg onOpenMap={() => navigate('/profile/map')} />

          {/* TRUST ROW */}
          <div className="flex items-center justify-between p-3 rounded-[14px] bg-sb border border-ln">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[8px] bg-wn/15 text-wn flex items-center justify-center">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12.5px] font-bold text-tx leading-tight">
                  ★ {copy.screens.profile.otherUser.zaraRating}
                </span>
                <span className="text-[10px] text-t3 uppercase tracking-wider font-semibold">
                  {copy.screens.profile.trust.connectedRating}
                </span>
              </div>
            </div>

            <div className="h-6 w-px bg-ln" />

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[8px] bg-ia/15 text-ia flex items-center justify-center">
                <Plane className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12.5px] font-bold text-tx leading-tight">
                  {copy.screens.profile.otherUser.zaraTrips}
                </span>
                <span className="text-[10px] text-t3 uppercase tracking-wider font-semibold">
                  {copy.screens.profile.trust.tripsCompleted}
                </span>
              </div>
            </div>

            <div className="h-6 w-px bg-ln" />

            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-ok" />
              <span className="text-[11px] font-bold text-tx">
                {copy.screens.profile.trust.verifiedId}
              </span>
            </div>
          </div>

          {/* FOLLOWER COUNTS ONE ROW DOWN AND SMALLER */}
          <div className="flex items-center justify-center gap-2 text-[12px] text-t3">
            <span className="font-semibold text-tx">1,420</span>
            <span>{copy.screens.profile.social.followers}</span>
            <span>·</span>
            <span className="font-semibold text-tx">380</span>
            <span>{copy.screens.profile.social.following}</span>
            <span>·</span>
            <span className="text-ia font-semibold flex items-center gap-1">
              <Users className="w-3 h-3" />
              {copy.screens.profile.otherUser.mutualTrips}
            </span>
          </div>
        </div>

        {/* TRIPS SECTION WITH GRID / TIMELINE SEGMENTED TOGGLE */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-extrabold text-tx">
              Zara’s Journeys ({zaraTrips.length})
            </span>
            <div className="w-36">
              <Segmented
                options={[
                  { value: 'grid', label: copy.screens.profile.tripsSection.gridTab, icon: <Grid className="w-3 h-3" /> },
                  { value: 'timeline', label: copy.screens.profile.tripsSection.timelineTab, icon: <ListFilter className="w-3 h-3" /> },
                ]}
                value={tripsTab}
                onChange={(val) => setTripsTab(val as 'grid' | 'timeline')}
              />
            </div>
          </div>

          {/* Grid View */}
          {tripsTab === 'grid' ? (
            <div className="grid grid-cols-1 gap-3">
              {zaraTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="w-full bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-[14.5px] font-bold text-tx leading-tight">
                        {trip.title}
                      </h4>
                      <span className="text-[12px] text-t3 mt-0.5 block">
                        {trip.destination}
                      </span>
                    </div>
                    <Pill variant="brand" className="text-[9.5px] font-bold">
                      {trip.tag}
                    </Pill>
                  </div>

                  <div className="flex items-center justify-between text-[11.5px] text-t3 font-mono pt-1 border-t border-ln">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-ia" />
                      <span>{trip.dates}</span>
                    </div>
                    <span className="text-tx font-semibold">{trip.role}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Timeline View */
            <div className="flex flex-col gap-3">
              {zaraTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="w-full bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-tx">
                      {trip.title}
                    </span>
                    <span className="text-[11px] font-mono text-t3">
                      {trip.dates.split('–')[0]}
                    </span>
                  </div>

                  <div className="p-2.5 bg-sb/50 rounded-[12px] border border-ln">
                    <RouteRail
                      origin={trip.origin}
                      destination={trip.destinationStop}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Report Profile Sheet */}
      <ReportSheet
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        targetType="profile"
        targetTitle={`${copy.screens.profile.otherUser.zaraName} (${copy.screens.profile.otherUser.zaraHandle})`}
        onSubmitReport={() => {
          setShowReportToast(true);
        }}
      />

      {/* Success Toast */}
      <Toast
        isOpen={showReportToast}
        onClose={() => setShowReportToast(false)}
        variant="success"
        message={copy.domain.reportSheet.successToast}
        description={copy.domain.reportSheet.successToastDesc}
      />
    </div>
  );
};
