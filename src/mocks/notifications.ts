import { AppNotification } from '@/types';

export const mockNotifications: AppNotification[] = [
  {
    id: 'NOTIF-CONFIRMED',
    type: 'booking_confirmed',
    title: 'Booking Confirmed — PNR SKY7Q2',
    message:
      'Flight SV-701 Karachi (KHI) → Jeddah (JED) confirmed for 2 passengers. E-tickets issued and saved to your Profile.',
    timestamp: '15m ago',
    group: 'Today',
    isRead: false,
    actionRoute: '/profile',
    meta: {
      pnr: 'SKY7Q2',
      flightCode: 'SV-701',
      route: 'KHI → JED',
    },
  },
  {
    id: 'NOTIF-002',
    type: 'join_request',
    title: 'New Trip Join Request',
    message:
      'Bilal Asghar requested to join your "Autumn Foliage Expedition: Lahore to Hunza" (2 seats remaining).',
    timestamp: '1h ago',
    group: 'Today',
    isRead: false,
    actionRoute: '/trips/requests',
    meta: {
      tripId: 'TRIP-001',
      route: 'Lahore → Hunza',
    },
  },
  {
    id: 'NOTIF-001',
    type: 'booking_reminder',
    title: 'Flight Departure Reminder',
    message:
      'Upcoming flight SV-701 Karachi (KHI) → Jeddah (JED) departs in 48 hours on 12 Oct at 08:45 PKT. Online check-in is now open.',
    timestamp: '3h ago',
    group: 'Today',
    isRead: false,
    actionRoute: '/profile',
    meta: {
      flightCode: 'SV-701',
      route: 'KHI → JED',
    },
  },
  {
    id: 'NOTIF-003',
    type: 'fare_drop',
    title: 'Fare-Drop Alert',
    message:
      'Fares dropped by PKR 14,000 on Emirates for Karachi (KHI) → Dubai (DXB). Now starting from PKR 54,000.',
    timestamp: '1d ago',
    group: 'Earlier',
    isRead: true,
    actionRoute: '/rihla',
    meta: {
      route: 'KHI → DXB',
      priceDropPKR: 14000,
    },
  },
  {
    id: 'NOTIF-004',
    type: 'booking_reminder',
    title: 'Terminal & Baggage Gate Info',
    message:
      'Baggage drop for PA-170 closes 60 minutes before departure at Karachi Jinnah International Terminal 1.',
    timestamp: '2d ago',
    group: 'Earlier',
    isRead: true,
    actionRoute: '/profile',
    meta: {
      flightCode: 'PA-170',
      route: 'KHI → JED',
    },
  },
  {
    id: 'NOTIF-JOIN-2',
    type: 'join_request',
    title: 'Trip Request Approved',
    message:
      'Zara Khan approved your request to join "Ottoman Heritage & Bosphorus Sail" in Istanbul.',
    timestamp: '3d ago',
    group: 'Earlier',
    isRead: true,
    actionRoute: '/trips',
    meta: {
      tripId: 'TRIP-003',
      route: 'Lahore → Istanbul',
    },
  },
];
