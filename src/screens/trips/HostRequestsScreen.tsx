import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Avatar } from '@/components/ui/Avatar';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Toast } from '@/components/ui/Toast';
import { copy } from '@/copy';
import { useTripsStore } from '@/store/useTripsStore';
import { ShieldCheck, Star, Check, X, Inbox } from 'lucide-react';

export const HostRequestsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { joinRequests, acceptJoinRequest, declineJoinRequest } = useTripsStore();

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAccept = (requestId: string) => {
    acceptJoinRequest(requestId);
    setToastMessage(copy.screens.trips.hostRequests.acceptToast);
  };

  const handleDecline = (requestId: string) => {
    declineJoinRequest(requestId);
    setToastMessage(copy.screens.trips.hostRequests.declineToast);
  };

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen">
      <Toast
        isOpen={!!toastMessage}
        onClose={() => setToastMessage(null)}
        variant="success"
        message={toastMessage || ''}
      />

      <AppBar
        title={copy.screens.trips.hostRequests.title}
        subtitle={copy.screens.trips.hostRequests.subtitle}
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 p-4 flex flex-col gap-3 pb-12 overflow-y-auto">
        {joinRequests.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <EmptyState
              icon={<Inbox className="w-8 h-8 text-ia" />}
              heading={copy.screens.trips.hostRequests.emptyHeading}
              body={copy.screens.trips.hostRequests.emptyBody}
            />
          </div>
        ) : (
          joinRequests.map((req) => {
            const isPending = req.status === 'pending';
            const isAccepted = req.status === 'accepted';
            const isDeclined = req.status === 'declined';

            return (
              <div
                key={req.id}
                className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3.5 shadow-sm"
              >
                {/* Applicant Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar
                      initials={req.applicantInitials}
                      size="md"
                      gradientVariant={req.applicantGradient}
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[15px] font-bold text-tx">
                          {req.applicantName}
                        </span>
                        {req.applicantVerified && (
                          <div
                            className="w-4 h-4 rounded-full bg-ok-bg text-ok flex items-center justify-center"
                            title="KYC Verified Traveller"
                          >
                            <ShieldCheck className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[12px] text-t3 font-mono">
                        <div className="flex items-center gap-0.5 text-wn">
                          <Star className="w-3 h-3 fill-wn" />
                          <span>{req.applicantRating.toFixed(1)}</span>
                        </div>
                        <span>·</span>
                        <span>{req.createdAt}</span>
                      </div>
                    </div>
                  </div>

                  {/* Status pill */}
                  {isAccepted && (
                    <Pill variant="success" className="text-[10px] font-bold">
                      {copy.screens.trips.hostRequests.acceptedBadge}
                    </Pill>
                  )}
                  {isDeclined && (
                    <Pill variant="neutral" className="text-[10px] font-bold">
                      {copy.screens.trips.hostRequests.declinedBadge}
                    </Pill>
                  )}
                  {isPending && (
                    <Pill variant="brand" className="text-[10px] font-bold">
                      {req.seatsRequested}{' '}
                      {copy.screens.trips.hostRequests.seatsSuffix}
                    </Pill>
                  )}
                </div>

                {/* Requested trip & note */}
                <div className="bg-sb border border-ln rounded-[14px] p-3 flex flex-col gap-1.5">
                  <span className="text-[11.5px] font-bold text-t3 uppercase tracking-wider">
                    {req.tripTitle}
                  </span>
                  <p className="text-[13px] text-tx leading-relaxed">
                    &ldquo;{req.note}&rdquo;
                  </p>
                </div>

                {/* Interactive Action Buttons */}
                {isPending && (
                  <div className="flex items-center gap-2 pt-1 border-t border-ln">
                    <Button
                      id={`accept-request-btn-${req.id}`}
                      variant="primary"
                      size="sm"
                      onClick={() => handleAccept(req.id)}
                      className="flex-1"
                    >
                      <Check className="w-4 h-4 me-1.5" />
                      {copy.screens.trips.hostRequests.acceptBtn}
                    </Button>
                    <Button
                      id={`decline-request-btn-${req.id}`}
                      variant="neutral"
                      size="sm"
                      onClick={() => handleDecline(req.id)}
                      className="flex-1"
                    >
                      <X className="w-4 h-4 me-1.5 text-er" />
                      {copy.screens.trips.hostRequests.declineBtn}
                    </Button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
