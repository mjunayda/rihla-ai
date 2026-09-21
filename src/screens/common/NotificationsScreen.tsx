import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Users,
  Sparkles,
  Plane,
  Bell,
  CheckCheck,
  ChevronRight,
} from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Pill } from '@/components/ui/Pill';
import { EmptyState } from '@/components/ui/EmptyState';
import { mockNotifications } from '@/mocks/notifications';
import { AppNotification, NotificationType } from '@/types';
import { copy } from '@/copy';

export const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<AppNotification[]>(mockNotifications);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleNotificationClick = (notif: AppNotification) => {
    // Mark as read
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
    );

    // Deep-link logic per Requirement 1: "tapping the booking one opens the trip in Profile"
    if (notif.type === 'booking_confirmed' || notif.type === 'booking_reminder') {
      navigate('/profile', {
        state: {
          focusBooking: true,
          pnr: notif.meta?.pnr || 'SKY7Q2',
        },
      });
      return;
    }

    if (notif.actionRoute) {
      navigate(notif.actionRoute);
    }
  };

  // Group notifications into Today and Earlier
  const todayNotifications = notifications.filter((n) => n.group === 'Today');
  const earlierNotifications = notifications.filter((n) => n.group === 'Earlier');

  const renderIcon = (type: NotificationType) => {
    switch (type) {
      case 'booking_confirmed':
        return (
          <div className="w-10 h-10 rounded-[12px] bg-ok/15 text-ok flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        );
      case 'booking_reminder':
        return (
          <div className="w-10 h-10 rounded-[12px] bg-wn/15 text-wn flex items-center justify-center flex-shrink-0">
            <Plane className="w-5 h-5" />
          </div>
        );
      case 'join_request':
        return (
          <div className="w-10 h-10 rounded-[12px] bg-soc/15 text-soc flex items-center justify-center flex-shrink-0">
            <Users className="w-5 h-5" />
          </div>
        );
      case 'fare_drop':
        return (
          <div className="w-10 h-10 rounded-[12px] bg-aiq/15 text-aiq flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-[12px] bg-sb text-ia flex items-center justify-center flex-shrink-0">
            <Bell className="w-5 h-5" />
          </div>
        );
    }
  };

  const renderPill = (type: NotificationType) => {
    switch (type) {
      case 'booking_confirmed':
        return (
          <Pill variant="success" className="text-[10px] font-bold">
            {copy.notifications.bookingConfirmedBadge}
          </Pill>
        );
      case 'booking_reminder':
        return (
          <Pill variant="warning" className="text-[10px] font-bold">
            {copy.notifications.reminderBadge}
          </Pill>
        );
      case 'join_request':
        return (
          <Pill variant="social" className="text-[10px] font-bold">
            {copy.notifications.joinRequestBadge}
          </Pill>
        );
      case 'fare_drop':
        return (
          <Pill variant="ai" className="text-[10px] font-bold">
            {copy.notifications.fareDropBadge}
          </Pill>
        );
      default:
        return null;
    }
  };

  const renderNotificationCard = (notif: AppNotification) => {
    return (
      <div
        key={notif.id}
        onClick={() => handleNotificationClick(notif)}
        className={`w-full p-4 rounded-[18px] border transition-all cursor-pointer flex flex-col gap-3 ${
          notif.isRead
            ? 'bg-sf border-ln hover:bg-sb/40'
            : 'bg-sf border-ia/40 shadow-xs ring-1 ring-ia/10'
        }`}
      >
        <div className="flex items-start gap-3">
          {renderIcon(notif.type)}

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14.5px] font-bold text-tx leading-tight truncate">
                {notif.title}
              </span>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className="text-[11px] text-t3 font-medium">
                  {notif.timestamp}
                </span>
                {!notif.isRead && (
                  <span
                    className="w-2 h-2 rounded-full bg-ia ring-2 ring-sf"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>

            <div className="mt-1 flex items-center gap-2">
              {renderPill(notif.type)}
              {notif.meta?.route && (
                <span className="text-[11.5px] font-mono font-medium text-t2">
                  {notif.meta.route}
                </span>
              )}
            </div>

            <p className="text-[13px] text-t2 leading-relaxed mt-2">
              {notif.message}
            </p>
          </div>
        </div>

        {/* Action Link Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-ln text-[12px] text-ia font-bold">
          <span>
            {notif.type === 'booking_confirmed' || notif.type === 'booking_reminder'
              ? copy.notifications.viewTripAction
              : notif.type === 'join_request'
              ? copy.notifications.reviewRequestAction
              : 'View Details'}
          </span>
          <ChevronRight className="w-4 h-4 rtl:rotate-180" />
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen">
      <AppBar
        title={copy.notifications.title}
        subtitle={copy.notifications.subtitle}
        showBack={true}
        onBack={() => navigate(-1)}
        actions={
          unreadCount > 0 ? (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-sb border border-ln text-tx hover:border-ia text-[11px] font-bold cursor-pointer transition-colors"
              title={copy.notifications.markAllRead}
            >
              <CheckCheck className="w-3.5 h-3.5 text-ia" />
              <span>{copy.notifications.markAllRead}</span>
            </button>
          ) : undefined
        }
      />

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-5">
        {notifications.length === 0 ? (
          <div className="my-auto py-12">
            <EmptyState
              icon={<Bell className="w-8 h-8 text-ia" />}
              heading={copy.notifications.emptyTitle}
              body={copy.notifications.emptyBody}
            />
          </div>
        ) : (
          <>
            {/* Today Section */}
            {todayNotifications.length > 0 && (
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
                    {copy.notifications.todaySection}
                  </span>
                  <span className="text-[11.5px] font-mono text-ia font-bold">
                    {todayNotifications.length}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {todayNotifications.map(renderNotificationCard)}
                </div>
              </section>
            )}

            {/* Earlier Section */}
            {earlierNotifications.length > 0 && (
              <section className="flex flex-col gap-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-t3 uppercase tracking-wider">
                    {copy.notifications.earlierSection}
                  </span>
                  <span className="text-[11.5px] font-mono text-t3 font-medium">
                    {earlierNotifications.length}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {earlierNotifications.map(renderNotificationCard)}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};
