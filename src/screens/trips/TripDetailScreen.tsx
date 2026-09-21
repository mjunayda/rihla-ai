import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Avatar } from '@/components/ui/Avatar';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { Stepper } from '@/components/ui/Stepper';
import { RouteRail } from '@/components/domain/RouteRail';
import { SeatsIndicator } from '@/components/domain/SeatsIndicator';
import { copy } from '@/copy';
import { useTripsStore } from '@/store/useTripsStore';
import { useSessionStore } from '@/store/useSessionStore';
import { JoinRequestSheet } from './JoinRequestSheet';
import { ReportSheet } from '@/components/domain/ReportSheet';
import { Toast } from '@/components/ui/Toast';
import {
  ShieldCheck,
  Star,
  Calendar,
  Users,
  MessageSquare,
  ShieldAlert,
  ChevronRight,
  Calculator,
  Lock,
  ArrowRight,
  Sparkles,
  MoreHorizontal,
} from 'lucide-react';

export const TripDetailScreen: React.FC = () => {
  const { tripId = 'TRIP-001' } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const { getTripById, chatMessages } = useTripsStore();
  const { verified } = useSessionStore();

  const trip = getTripById(tripId);

  // Cost split calculator state
  const defaultTotal = (trip?.perPersonCostPKR || 42000) * (trip?.totalSeats || 4);
  const [totalCostInput, setTotalCostInput] = useState<number>(defaultTotal);
  const [sharingSeats, setSharingSeats] = useState<number>(trip?.totalSeats || 4);

  // Interactive sheet states
  const [isJoinSheetOpen, setIsJoinSheetOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [showReportToast, setShowReportToast] = useState(false);

  if (!trip) {
    return (
      <div className="flex-1 flex flex-col bg-bg text-tx items-center justify-center p-6">
        <h2 className="text-[18px] font-bold">Trip not found</h2>
        <Button
          variant="primary"
          size="md"
          onClick={() => navigate('/trips')}
          className="mt-4"
        >
          Return to Trips
        </Button>
      </div>
    );
  }

  // Live calculation for per-person contribution
  const perPersonCalculated = Math.max(
    0,
    Math.round(totalCostInput / Math.max(1, sharingSeats))
  );

  // RouteRail props
  const routeOrigin = {
    name: trip.origin,
    caption: 'Departure point',
  };
  const routeDestination = {
    name: trip.destination,
    caption: 'Final destination',
  };
  const routeStops = trip.routeStops
    .filter((s) => s !== trip.origin && s !== trip.destination)
    .map((stopName) => ({
      name: stopName,
    }));

  const messages = chatMessages[trip.id] || [];
  const lastMessage = messages[messages.length - 1];

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen pb-16">
      <AppBar
        title={trip.title}
        subtitle={trip.dates}
        onBack={() => navigate('/trips')}
        actions={[
          {
            id: 'trip-more',
            icon: <MoreHorizontal className="w-4 h-4" />,
            label: 'More options',
            onClick: () => setIsReportOpen(true),
          },
        ]}
      />

      <div className="flex-1 p-4 flex flex-col gap-5 overflow-y-auto">
        {/* ========================================================================= */}
        {/* 1. ROUTE & DATES RAIL                                                     */}
        {/* ========================================================================= */}
        <div className="bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
              {copy.screens.trips.detail.routeSectionTitle}
            </span>
            <div className="flex items-center gap-1.5 text-[12px] font-mono text-t2">
              <Calendar className="w-3.5 h-3.5 text-ia" />
              <span>{trip.dates}</span>
            </div>
          </div>

          <RouteRail
            origin={routeOrigin}
            destination={routeDestination}
            stops={routeStops}
            className="py-1"
          />

          <div className="flex items-center justify-between pt-2.5 border-t border-ln">
            <SeatsIndicator
              totalSeats={trip.totalSeats}
              filledSeats={trip.filledSeats}
              label={
                trip.isFull
                  ? copy.screens.trips.fullWaitlistLabel
                  : `${trip.availableSeats} ${copy.screens.trips.availableSeatsSuffix}`
              }
            />
            <div className="flex items-baseline gap-1">
              <span className="text-[11px] text-t3">{copy.screens.trips.perPersonSuffix}:</span>
              <span className="font-mono text-[16px] font-extrabold text-ia tabular-nums">
                PKR {trip.perPersonCostPKR.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. HOST CARD                                                              */}
        {/* ========================================================================= */}
        <div className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3 shadow-sm">
          <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
            {copy.screens.trips.detail.hostSectionTitle}
          </span>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar
                initials={trip.host.initials}
                size="md"
                gradientVariant={trip.host.gradientVariant}
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[15px] font-bold text-tx">
                    {trip.host.name}
                  </span>
                  {trip.host.verified && (
                    <div
                      className="w-4 h-4 rounded-full bg-ok-bg text-ok flex items-center justify-center"
                      title={copy.screens.trips.detail.hostBadge}
                    >
                      <ShieldCheck className="w-3 h-3" />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[12px] text-t3 font-mono mt-0.5">
                  <div className="flex items-center gap-1 text-wn">
                    <Star className="w-3 h-3 fill-wn" />
                    <span className="font-bold">{trip.host.rating.toFixed(2)}</span>
                  </div>
                  <span>·</span>
                  <span>
                    {trip.host.tripsCompleted} {copy.screens.trips.detail.hostTripsSuffix}
                  </span>
                </div>
              </div>
            </div>

            <Pill variant="brand" className="text-[10px] font-bold">
              {copy.screens.trips.detail.hostBadge}
            </Pill>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. CONFIRMED MEMBERS ROW                                                  */}
        {/* ========================================================================= */}
        <div className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
              {copy.screens.trips.detail.membersSectionTitle}
            </span>
            <span className="text-[11.5px] font-mono text-t2">
              {trip.filledSeats} / {trip.totalSeats} seats
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {/* Host avatar first */}
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className="relative">
                <Avatar
                  initials={trip.host.initials}
                  size="sm"
                  gradientVariant={trip.host.gradientVariant}
                />
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-ia text-sf flex items-center justify-center text-[8px] font-bold">
                  H
                </div>
              </div>
              <span className="text-[10.5px] font-medium text-t2 truncate max-w-[50px]">
                {trip.host.name.split(' ')[0]}
              </span>
            </div>

            {/* Confirmed members */}
            {trip.members.map((member) => (
              <div
                key={member.id}
                className="flex flex-col items-center gap-1 flex-shrink-0"
              >
                <Avatar
                  initials={member.initials}
                  size="sm"
                  gradientVariant={member.gradientVariant}
                />
                <span className="text-[10.5px] font-medium text-t2 truncate max-w-[50px]">
                  {member.name.split(' ')[0]}
                </span>
              </div>
            ))}

            {/* Empty available seats */}
            {Array.from({ length: Math.max(0, trip.availableSeats) }).map(
              (_, i) => (
                <div
                  key={`empty-${i}`}
                  className="flex flex-col items-center gap-1 flex-shrink-0"
                >
                  <div className="w-[32px] h-[32px] rounded-full border border-dashed border-ls flex items-center justify-center text-t3 text-[11px] font-mono">
                    +
                  </div>
                  <span className="text-[10px] text-t3">Open</span>
                </div>
              )
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. INTERACTIVE COST-SPLIT CALCULATOR                                       */}
        {/* ========================================================================= */}
        <div className="bg-sf border-2 border-ia/20 rounded-[20px] p-4 flex flex-col gap-3.5 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-[10px] bg-sb text-ia flex items-center justify-center">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-[15px] font-extrabold text-tx">
                {copy.screens.trips.detail.calculatorTitle}
              </h3>
              <span className="text-[11.5px] text-t3">
                {copy.screens.trips.detail.calculatorSubtitle}
              </span>
            </div>
          </div>

          {/* Total Budget Input */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="calc-total-budget"
              className="text-[12px] font-semibold text-t2"
            >
              {copy.screens.trips.detail.totalTripCostLabel}
            </label>
            <input
              id="calc-total-budget"
              type="number"
              value={totalCostInput}
              onChange={(e) => setTotalCostInput(Number(e.target.value) || 0)}
              step={1000}
              min={1000}
              className="w-full h-[48px] px-3.5 rounded-[14px] bg-sb border border-ln text-tx font-mono font-bold text-[15px] tabular-nums focus:outline-none focus:border-ia focus:ring-2 focus:ring-ia/20"
            />
          </div>

          {/* Seats Stepper */}
          <div className="flex items-center justify-between p-3 rounded-[14px] bg-sb border border-ln">
            <div className="flex flex-col">
              <span className="text-[13px] font-bold text-tx">
                {copy.screens.trips.detail.seatsSharingLabel}
              </span>
              <span className="text-[11px] text-t3">
                Stepped dynamically
              </span>
            </div>
            <Stepper
              value={sharingSeats}
              min={2}
              max={12}
              onChange={setSharingSeats}
              ariaLabel={copy.screens.trips.detail.seatsSharingLabel}
            />
          </div>

          {/* Live Calculated Amount */}
          <div className="p-3.5 rounded-[14px] bg-gradient-to-r from-sb via-sf to-sb border border-ln flex items-center justify-between">
            <span className="text-[12.5px] font-bold text-tx">
              {copy.screens.trips.detail.perPersonEstLabel}
            </span>
            <span className="text-[20px] font-mono font-black text-ia tabular-nums">
              PKR {perPersonCalculated.toLocaleString()}
            </span>
          </div>

          {/* Capped at actual cost note */}
          <div className="p-2.5 rounded-[10px] bg-sb/80 border border-ln flex items-center gap-2 text-[11.5px] text-t2">
            <Sparkles className="w-3.5 h-3.5 text-ia flex-shrink-0" />
            <span className="italic font-medium">
              &ldquo;{copy.screens.trips.detail.costCapNotice}&rdquo;
            </span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 5. TRIP CHAT PREVIEW                                                      */}
        {/* ========================================================================= */}
        <button
          id="open-trip-chat-btn"
          type="button"
          onClick={() => navigate(`/trips/${trip.id}/chat`)}
          className="w-full bg-sf border border-ln rounded-[18px] p-4 flex items-center justify-between text-start hover:border-ia/40 transition-colors shadow-sm cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-sb text-ia flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[14.5px] font-bold text-tx">
                {copy.screens.trips.detail.chatPreviewTitle}
              </span>
              <span className="text-[12px] text-t3 line-clamp-1">
                {lastMessage
                  ? `${lastMessage.senderName}: ${lastMessage.text}`
                  : copy.screens.trips.detail.chatPreviewSubtitle}
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-t3" />
        </button>

        {/* ========================================================================= */}
        {/* 6. SAFETY PANEL PREVIEW                                                   */}
        {/* ========================================================================= */}
        <button
          id="open-safety-panel-btn"
          type="button"
          onClick={() => navigate(`/trips/${trip.id}/safety`)}
          className="w-full bg-sf border border-ln rounded-[18px] p-4 flex items-center justify-between text-start hover:border-ia/40 transition-colors shadow-sm cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-er-bg text-er flex items-center justify-center flex-shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[14.5px] font-bold text-tx">
                {copy.screens.trips.detail.safetyPreviewTitle}
              </span>
              <span className="text-[12px] text-t3">
                {copy.screens.trips.detail.safetyPreviewSubtitle}
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-t3" />
        </button>

        {/* ========================================================================= */}
        {/* 7. REQUEST TO JOIN (GATED ON SESSION STORE VERIFIED === TRUE)             */}
        {/* ========================================================================= */}
        <div className="pt-2">
          {verified ? (
            /* VERIFIED: Active Request Button */
            <Button
              id="request-to-join-btn"
              variant="primary"
              size="lg"
              onClick={() => setIsJoinSheetOpen(true)}
              className="w-full shadow-lg"
            >
              <Users className="w-4 h-4 me-2" />
              {trip.isFull
                ? copy.screens.trips.detail.joinWaitlistBtn
                : copy.screens.trips.detail.requestToJoinBtn}
            </Button>
          ) : (
            /* UNVERIFIED: KYC Teaser Card */
            <div
              id="kyc-teaser-card"
              className="bg-sf border-2 border-wn/40 rounded-[20px] p-4 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-wn">
                  <Lock className="w-4 h-4" />
                  <span className="text-[14.5px] font-extrabold text-tx">
                    {copy.screens.trips.detail.kycTeaserTitle}
                  </span>
                </div>
                <Pill variant="warning" className="text-[10px] font-bold">
                  {copy.screens.trips.detail.kycTeaserBadge}
                </Pill>
              </div>

              <p className="text-[12.5px] text-t2 leading-relaxed">
                {copy.screens.trips.detail.kycTeaserBody}
              </p>

              <Button
                id="kyc-teaser-cta-btn"
                variant="neutral"
                size="md"
                onClick={() => navigate('/kyc')}
                className="w-full text-wn border-wn/30 hover:border-wn mt-1"
              >
                {copy.screens.trips.detail.kycTeaserCta}
                <ArrowRight className="w-4 h-4 ms-2" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Join Request Sheet */}
      <JoinRequestSheet
        isOpen={isJoinSheetOpen}
        onClose={() => setIsJoinSheetOpen(false)}
        trip={trip}
      />

      {/* Report Trip Sheet */}
      <ReportSheet
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        targetType="trip"
        targetTitle={`${trip.title} (${trip.origin} → ${trip.destination})`}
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
