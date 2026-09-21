import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Users, ChevronRight, Clock, AlertCircle } from 'lucide-react';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { copy } from '@/copy';

export interface BookingReminderCardProps {
  className?: string;
  onManageClick?: () => void;
}

export const BookingReminderCard: React.FC<BookingReminderCardProps> = ({
  className = '',
  onManageClick,
}) => {
  const navigate = useNavigate();

  const handleAction = () => {
    if (onManageClick) {
      onManageClick();
    } else {
      navigate('/profile');
    }
  };

  return (
    <div
      className={`bg-sf rounded-[18px] border border-ln p-4 flex flex-col gap-3 shadow-xs relative overflow-hidden ${className}`}
      role="region"
      aria-label="Flight booking reminder"
    >
      {/* Decorative subtle accent line at top start */}
      <div className="absolute top-0 start-0 w-24 h-1 bg-grad rounded-ee-full opacity-90" />

      {/* Header row: Pill & Timer indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-[9px] bg-ia/10 flex items-center justify-center text-ia">
            <Plane className="w-4 h-4" />
          </span>
          <Pill variant="brand" className="text-[10.5px] font-bold uppercase tracking-wider">
            {copy.screens.home.systemCards.bookingReminderBadge}
          </Pill>
        </div>

        <span className="flex items-center gap-1 text-[11.5px] font-mono text-t3">
          <Clock className="w-3.5 h-3.5" />
          in 3 days
        </span>
      </div>

      {/* Main Copy & Route info */}
      <div className="flex flex-col gap-1">
        <h3 className="text-[15px] font-bold text-tx leading-tight">
          {copy.screens.home.systemCards.bookingReminderTitle}
        </h3>
        <p className="text-[12.5px] text-t2 leading-relaxed">
          {copy.screens.home.systemCards.bookingReminderSubtitle}
        </p>
      </div>

      {/* Action Row */}
      <div className="pt-2 border-t border-ln flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11.5px] text-wn font-medium">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Have passport ready</span>
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={handleAction}
          className="min-h-[34px] px-3.5 text-[12px]"
        >
          <span>{copy.screens.home.systemCards.bookingReminderAction}</span>
          <ChevronRight className="w-3.5 h-3.5 ms-1 rtl:rotate-180" />
        </Button>
      </div>
    </div>
  );
};

export interface JoinRequestCardProps {
  className?: string;
  onViewClick?: () => void;
}

export const JoinRequestCard: React.FC<JoinRequestCardProps> = ({
  className = '',
  onViewClick,
}) => {
  const navigate = useNavigate();

  const handleAction = () => {
    if (onViewClick) {
      onViewClick();
    } else {
      navigate('/trips');
    }
  };

  return (
    <div
      className={`bg-sf rounded-[18px] border border-ln p-4 flex flex-col gap-3 shadow-xs relative overflow-hidden ${className}`}
      role="region"
      aria-label="Trip join request activity"
    >
      {/* Decorative subtle accent line at top start */}
      <div className="absolute top-0 start-0 w-24 h-1 bg-gradient-to-r from-soc to-ia rounded-ee-full opacity-90" />

      {/* Header row: Pill & Category */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-[9px] bg-soc/10 flex items-center justify-center text-soc">
            <Users className="w-4 h-4" />
          </span>
          <Pill variant="social" className="text-[10.5px] font-bold uppercase tracking-wider">
            {copy.screens.home.systemCards.joinRequestBadge}
          </Pill>
        </div>

        <span className="text-[11.5px] text-t3 font-medium">1h ago</span>
      </div>

      {/* Content Row with User Avatar */}
      <div className="flex items-start gap-3">
        <Avatar
          initials="ZK"
          size="md"
          gradientVariant="grad-2"
          aria-label="Zara Khan"
        />

        <div className="flex flex-col flex-1 min-w-0">
          <h3 className="text-[14px] font-bold text-tx leading-tight">
            {copy.screens.home.systemCards.joinRequestTitle}
          </h3>
          <p className="text-[12px] text-t2 leading-normal mt-0.5">
            {copy.screens.home.systemCards.joinRequestSubtitle}
          </p>
        </div>
      </div>

      {/* Action Row */}
      <div className="pt-2 border-t border-ln flex items-center justify-end gap-2">
        <Button
          size="sm"
          variant="primary"
          onClick={handleAction}
          className="min-h-[34px] px-4 text-[12px]"
        >
          <span>{copy.screens.home.systemCards.joinRequestAction}</span>
          <ChevronRight className="w-3.5 h-3.5 ms-1 rtl:rotate-180" />
        </Button>
      </div>
    </div>
  );
};
