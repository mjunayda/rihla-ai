export interface Airline {
  id: string;
  name: string;
  code: 'PK' | 'PA' | 'ER' | 'SV' | 'EK' | 'QR';
  gradient: string;
  accentColor: string;
}

export interface FlightSegment {
  flightNumber: string;
  departureAirport: string; // KHI, LHE, ISB, JED, DXB
  departureCity: string;
  departureTime: string; // HH:mm
  arrivalAirport: string;
  arrivalCity: string;
  arrivalTime: string; // HH:mm
  duration: string; // e.g. "4h 30m"
  stops: number; // 0 or 1
  stopAirport?: string;
  nextDayArrival?: boolean;
}

export interface Flight {
  id: string;
  airline: Airline;
  outbound: FlightSegment;
  returnFlight?: FlightSegment;
  origin: string;
  destination: string;
  departureDate: string; // YYYY-MM-DD
  returnDate?: string;
  passengers: number;
  cabinClass: 'Economy' | 'Business';
  totalPricePKR: number; // between Rs 48,000–185,000
  pricePerPersonPKR: number;
  baggage: string; // "Hand baggage only (7kg)" vs "30kg checked + 7kg hand"
  hasCheckedBaggage: boolean;
  refundable: boolean;
  refundPolicy: string;
  selectionReason: string; // one-line selection reason
  quoteExpiresAt: string; // ISO string
  quoteExpirySeconds: number; // remaining seconds countdown
}

export type AvatarGradient =
  | 'grad-2'
  | 'gradient-fuchsia-violet'
  | 'gradient-azure-cyan'
  | 'gradient-indigo-fuchsia'
  | 'gradient-cyan-azure';

export type AuthorGradient = AvatarGradient;

export const gradientTokenMap: Record<AvatarGradient, string> = {
  'grad-2': 'var(--grad-2)',
  'gradient-fuchsia-violet': 'var(--grad-fuchsia-violet)',
  'gradient-azure-cyan': 'var(--grad-azure-cyan)',
  'gradient-indigo-fuchsia': 'var(--grad-indigo-fuchsia)',
  'gradient-cyan-azure': 'var(--grad-cyan-azure)',
};

export interface Author {
  id: string;
  name: string;
  handle: string;
  initials: string;
  gradientVariant: AvatarGradient;
}

export interface BookableStrip {
  destination: string;
  route: string;
  startingPricePKR: number;
  ctaText: string;
}

export interface PostComment {
  id: string;
  postId: string;
  author: Author;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  author: Author;
  location: string;
  country: string;
  caption: string;
  imageUrl?: string;
  likeCount: number;
  commentCount: number;
  timestamp: string;
  bookableStrip?: BookableStrip;
}

export interface TripHost {
  id: string;
  name: string;
  initials: string;
  gradientVariant: AvatarGradient;
  verified: boolean;
  rating: number;
  tripsCompleted: number;
}

export interface TripMember {
  id: string;
  name: string;
  initials: string;
  gradientVariant: AvatarGradient;
}

export interface Trip {
  id: string;
  title: string;
  origin: string;
  destination: string;
  routeStops: string[];
  host: TripHost;
  dates: string;
  totalSeats: number;
  filledSeats: number;
  availableSeats: number;
  perPersonCostPKR: number;
  members: TripMember[];
  isFull: boolean;
}

export type FieldConfidence = 'high' | 'low';

export interface SavedTraveller {
  id: string;
  surname: string;
  givenNames: string;
  documentNumber: string;
  documentType: 'Passport' | 'CNIC';
  dateOfBirth: string;
  nationality: string;
  issuingCountry: string;
  expiryDate: string;
  gender: 'M' | 'F';
  isPrimary?: boolean;
  fieldConfidence?: {
    surname?: FieldConfidence;
    givenNames?: FieldConfidence;
    documentNumber?: FieldConfidence;
    dateOfBirth?: FieldConfidence;
    nationality?: FieldConfidence;
    expiryDate?: FieldConfidence;
  };
}

export type PassengerFieldKey =
  | 'givenNames'
  | 'surname'
  | 'dateOfBirth'
  | 'nationality'
  | 'documentType'
  | 'documentNumber'
  | 'expiryDate'
  | 'contactPhone'
  | 'contactEmail';

export interface PassengerData {
  id: string;
  paxIndex: number;
  type: 'adult';
  givenNames: string;
  surname: string;
  dateOfBirth: string;
  nationality: string;
  documentType: 'Passport' | 'CNIC';
  documentNumber: string;
  expiryDate: string;
  contactPhone?: string;
  contactEmail?: string;
  lowConfidenceFields: Partial<Record<PassengerFieldKey, boolean>>;
}

export type NotificationType =
  | 'booking_reminder'
  | 'booking_confirmed'
  | 'join_request'
  | 'fare_drop';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  group?: 'Today' | 'Earlier';
  isRead: boolean;
  actionRoute?: string;
  meta?: {
    pnr?: string;
    flightCode?: string;
    tripId?: string;
    route?: string;
    priceDropPKR?: number;
  };
}

export type ReportReason =
  | 'spam'
  | 'fake_profile'
  | 'safety_concern'
  | 'offensive_content'
  | 'scam_fraud'
  | 'other';

export type ReportTargetType = 'post' | 'profile' | 'trip';

export interface FaqItem {
  id: string;
  category: 'payment' | 'booking' | 'kyc' | 'safety' | 'contact';
  question: string;
  answer: string;
  tags: string[];
}

export type PaymentMethodId =
  | 'google_pay'
  | 'saved_card'
  | 'new_card'
  | 'jazzcash'
  | 'easypaisa'
  | 'bank_transfer';

export interface PassengerETicket {
  passengerId: string;
  passengerName: string;
  ticketNumber: string; // e.g. ETK-217-9482710492
}

export interface BookedTrip {
  id: string; // e.g. TRIP-SKY7Q2
  pnr: string; // SKY7Q2
  flight: Flight;
  passengers: PassengerData[];
  eTickets: PassengerETicket[];
  totalPricePKR: number;
  paymentMethod: PaymentMethodId;
  status: 'confirmed';
  createdAt: string;
}

export type PinCategory =
  | 'All'
  | 'Mountains'
  | 'Beaches'
  | 'City'
  | 'Umrah'
  | 'Food'
  | 'Adventure';

export type PinAspect = 'tall' | 'square' | 'portrait';

export interface Pin {
  id: string;
  title: string;
  subtitle: string;
  country: string;
  categories: PinCategory[];
  startingPricePKR: number;
  priceHint: string;
  aspect: PinAspect;
  gradientVariant: string;
  gradientBackground: string;
  description: string;
  bestTimeToVisit: string;
  duration: string;
  highlights: string[];
  tags: string[];
  flightDeepLinkQuery: string;
  relatedPinIds: string[];
  imageUrl?: string;
}

