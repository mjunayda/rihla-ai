import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Trip, TripMember, AvatarGradient } from '@/types';
import { mockTrips } from '@/mocks/trips';

export interface TripJoinRequest {
  id: string;
  tripId: string;
  tripTitle: string;
  applicantId: string;
  applicantName: string;
  applicantInitials: string;
  applicantGradient: AvatarGradient;
  applicantVerified: boolean;
  applicantRating: number;
  seatsRequested: number;
  note: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

export interface TripChatMessage {
  id: string;
  tripId: string;
  senderId: string;
  senderName: string;
  senderInitials: string;
  senderGradient: AvatarGradient;
  isCurrentUser: boolean;
  text: string;
  timestamp: string;
  isSystem?: boolean;
}

export interface TripsState {
  trips: Trip[];
  userCreatedTripIds: string[];
  joinRequests: TripJoinRequest[];
  chatMessages: Record<string, TripChatMessage[]>;
  liveLocationSharing: Record<string, boolean>;
  sosTriggeredAt: Record<string, string | null>;

  // Actions
  createTrip: (tripData: Omit<Trip, 'id' | 'isFull'>) => Trip;
  sendJoinRequest: (tripId: string, note: string, seats?: number) => void;
  acceptJoinRequest: (requestId: string) => void;
  declineJoinRequest: (requestId: string) => void;
  sendChatMessage: (tripId: string, text: string) => void;
  toggleLiveLocation: (tripId: string) => void;
  triggerSOS: (tripId: string) => void;
  getTripById: (tripId: string) => Trip | undefined;
  getPendingRequestsCount: () => number;
}

const initialJoinRequests: TripJoinRequest[] = [
  {
    id: 'req-001',
    tripId: 'TRIP-001',
    tripTitle: 'Autumn Foliage Expedition: Lahore to Hunza & Passu',
    applicantId: 'user-amina',
    applicantName: 'Amina Sheikh',
    applicantInitials: 'AS',
    applicantGradient: 'gradient-fuchsia-violet',
    applicantVerified: true,
    applicantRating: 4.9,
    seatsRequested: 1,
    note: 'Hi Imran! I do landscape photography and would love to join your autumn expedition. I pack light and have experience with high-altitude trekking.',
    status: 'pending',
    createdAt: '2 hours ago',
  },
  {
    id: 'req-002',
    tripId: 'TRIP-003',
    tripTitle: 'Capital to Karakoram: Islamabad to Skardu Lakes & Deosai',
    applicantId: 'user-daniyal',
    applicantName: 'Daniyal Qureshi',
    applicantInitials: 'DQ',
    applicantGradient: 'grad-2',
    applicantVerified: true,
    applicantRating: 4.85,
    seatsRequested: 1,
    note: 'Hey Bilal! Looking to join your Skardu road trip. I have my own cold weather gear and can share driving if needed.',
    status: 'pending',
    createdAt: '5 hours ago',
  },
];

const initialChatMessages: Record<string, TripChatMessage[]> = {
  'TRIP-001': [
    {
      id: 'msg-01',
      tripId: 'TRIP-001',
      senderId: 'host-imran',
      senderName: 'Imran Tariq (Host)',
      senderInitials: 'IT',
      senderGradient: 'gradient-azure-cyan',
      isCurrentUser: false,
      text: 'Salam everyone! Welcome to the Autumn Hunza expedition chat. We will depart from Lahore at 05:00 AM sharp on 24 Oct.',
      timestamp: 'Yesterday, 04:30 PM',
    },
    {
      id: 'msg-02',
      tripId: 'TRIP-001',
      senderId: 'mem-1',
      senderName: 'Zara Khan',
      senderInitials: 'ZK',
      senderGradient: 'grad-2',
      isCurrentUser: false,
      text: 'Excited for this! Are we stopping in Naran for lunch or driving straight to Chilas?',
      timestamp: 'Yesterday, 05:12 PM',
    },
    {
      id: 'msg-03',
      tripId: 'TRIP-001',
      senderId: 'host-imran',
      senderName: 'Imran Tariq (Host)',
      senderInitials: 'IT',
      senderGradient: 'gradient-azure-cyan',
      isCurrentUser: false,
      text: 'We will break for lunch in Naran and cross Babusar before sunset while the weather is clear.',
      timestamp: 'Yesterday, 05:20 PM',
    },
    {
      id: 'msg-04',
      tripId: 'TRIP-001',
      senderId: 'sys-1',
      senderName: 'System',
      senderInitials: 'R',
      senderGradient: 'grad-2',
      isCurrentUser: false,
      text: 'Imran Tariq updated meetup point: Thokar Niaz Baig Interchange.',
      timestamp: 'Today, 09:00 AM',
      isSystem: true,
    },
  ],
  'TRIP-002': [
    {
      id: 'msg-05',
      tripId: 'TRIP-002',
      senderId: 'host-fatima',
      senderName: 'Fatima Ahmed (Host)',
      senderInitials: 'FA',
      senderGradient: 'gradient-fuchsia-violet',
      isCurrentUser: false,
      text: 'Hello team! All 4 seats are confirmed for Dubai GITEX. See everyone at Jinnah Intl Terminal 1.',
      timestamp: '2 days ago',
    },
  ],
};

export const useTripsStore = create<TripsState>()(
  persist(
    (set, get) => ({
      trips: mockTrips,
      userCreatedTripIds: [],
      joinRequests: initialJoinRequests,
      chatMessages: initialChatMessages,
      liveLocationSharing: {
        'TRIP-001': true,
      },
      sosTriggeredAt: {},

      createTrip: (tripData) => {
        const id = `TRIP-${Date.now().toString(36).toUpperCase()}`;
        const newTrip: Trip = {
          ...tripData,
          id,
          isFull: tripData.availableSeats <= 0,
        };

        set((state) => ({
          trips: [newTrip, ...state.trips],
          userCreatedTripIds: [id, ...state.userCreatedTripIds],
          chatMessages: {
            ...state.chatMessages,
            [id]: [
              {
                id: `msg-${Date.now()}`,
                tripId: id,
                senderId: tripData.host.id,
                senderName: `${tripData.host.name} (Host)`,
                senderInitials: tripData.host.initials,
                senderGradient: tripData.host.gradientVariant,
                isCurrentUser: true,
                text: `Welcome to the group chat for ${tripData.title}! Feel free to coordinate packing and itinerary details here.`,
                timestamp: 'Just now',
              },
            ],
          },
        }));

        return newTrip;
      },

      sendJoinRequest: (tripId, note, seats = 1) => {
        const trip = get().trips.find((t) => t.id === tripId);
        if (!trip) return;

        const newRequest: TripJoinRequest = {
          id: `req-${Date.now().toString(36)}`,
          tripId,
          tripTitle: trip.title,
          applicantId: 'user-current',
          applicantName: 'Muhammad Junaid',
          applicantInitials: 'MJ',
          applicantGradient: 'grad-2',
          applicantVerified: true,
          applicantRating: 4.8,
          seatsRequested: seats,
          note: note.trim() || 'Excited to travel with the group!',
          status: 'pending',
          createdAt: 'Just now',
        };

        set((state) => ({
          joinRequests: [newRequest, ...state.joinRequests],
        }));
      },

      acceptJoinRequest: (requestId) => {
        set((state) => {
          const req = state.joinRequests.find((r) => r.id === requestId);
          if (!req) return state;

          // Update the trip seats and members
          const updatedTrips = state.trips.map((t) => {
            if (t.id === req.tripId) {
              const newFilled = Math.min(t.totalSeats, t.filledSeats + req.seatsRequested);
              const newAvailable = Math.max(0, t.totalSeats - newFilled);
              const newMember: TripMember = {
                id: req.applicantId,
                name: req.applicantName,
                initials: req.applicantInitials,
                gradientVariant: req.applicantGradient,
              };
              return {
                ...t,
                filledSeats: newFilled,
                availableSeats: newAvailable,
                isFull: newAvailable === 0,
                members: [...t.members, newMember],
              };
            }
            return t;
          });

          const updatedRequests = state.joinRequests.map((r) =>
            r.id === requestId ? { ...r, status: 'accepted' as const } : r
          );

          // Add a system welcome message to the trip chat
          const currentChat = state.chatMessages[req.tripId] || [];
          const systemMsg: TripChatMessage = {
            id: `sys-${Date.now()}`,
            tripId: req.tripId,
            senderId: 'system',
            senderName: 'System',
            senderInitials: 'R',
            senderGradient: 'grad-2',
            isCurrentUser: false,
            text: `${req.applicantName} joined the trip.`,
            timestamp: 'Just now',
            isSystem: true,
          };

          return {
            trips: updatedTrips,
            joinRequests: updatedRequests,
            chatMessages: {
              ...state.chatMessages,
              [req.tripId]: [...currentChat, systemMsg],
            },
          };
        });
      },

      declineJoinRequest: (requestId) => {
        set((state) => ({
          joinRequests: state.joinRequests.map((r) =>
            r.id === requestId ? { ...r, status: 'declined' as const } : r
          ),
        }));
      },

      sendChatMessage: (tripId, text) => {
        if (!text.trim()) return;
        const newMsg: TripChatMessage = {
          id: `msg-${Date.now()}`,
          tripId,
          senderId: 'user-current',
          senderName: 'Muhammad Junaid',
          senderInitials: 'MJ',
          senderGradient: 'grad-2',
          isCurrentUser: true,
          text: text.trim(),
          timestamp: 'Just now',
        };

        set((state) => ({
          chatMessages: {
            ...state.chatMessages,
            [tripId]: [...(state.chatMessages[tripId] || []), newMsg],
          },
        }));
      },

      toggleLiveLocation: (tripId) => {
        set((state) => ({
          liveLocationSharing: {
            ...state.liveLocationSharing,
            [tripId]: !state.liveLocationSharing[tripId],
          },
        }));
      },

      triggerSOS: (tripId) => {
        set((state) => ({
          liveLocationSharing: {
            ...state.liveLocationSharing,
            [tripId]: true,
          },
          sosTriggeredAt: {
            ...state.sosTriggeredAt,
            [tripId]: new Date().toISOString(),
          },
        }));
      },

      getTripById: (tripId) => {
        return get().trips.find((t) => t.id === tripId);
      },

      getPendingRequestsCount: () => {
        return get().joinRequests.filter((r) => r.status === 'pending').length;
      },
    }),
    {
      name: 'rihla-connected-trips',
    }
  )
);
