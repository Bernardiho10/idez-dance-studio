// Core Types for iDez Entertainment Booking System

export type ServiceCategory =
  | 'wedding'
  | 'corporate'
  | 'training'
  | 'performers';

export type MediaCategory =
  | 'all'
  | 'entourage'
  | 'mamma_mia'
  | 'afterparty'
  | 'aerial'
  | 'ballroom';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  subtitle?: string;
  startingPrice: number;
  priceFormatted: string;
  priceNote?: string;
  description: string;
  idealFor?: string[];
  includes?: string[];
  durationMinutes?: number;
  highlight?: boolean;
  previewImage?: string;
}

export interface SignatureProduction {
  id: string;
  indexLabel: string; // "01", "02", "03", "04"
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  storylinePoints: string[];
  officialRateNote: string;
  linkedServiceId: string;
  linkedCategory: ServiceCategory;
  videoUrl: string;
  videoStartSeconds?: number;
  posterImage: string;
  stills: { url: string; caption: string }[];
  mediaCategory: MediaCategory;
}

export interface CreativeDirectionOption {
  id: 'none' | 'lite' | 'full';
  title: string;
  price: number;
  priceFormatted: string;
  description: string;
  deliverables: string[];
}

export type PaymentChoice = 'deposit_70' | 'full_100';

export interface BookingFormState {
  // Step 1: Package Selection
  selectedCategory: ServiceCategory;
  selectedServiceId: string | null;

  // Step 2: Date & Slot
  selectedDate: string | null; // YYYY-MM-DD
  selectedSlot: string | null;

  // Step 3: Customization & Logistics
  creativeDirection: 'none' | 'lite' | 'full';
  eventLocation: 'abuja' | 'outside_abuja';
  eventCity?: string;
  performerCount?: number;
  isRushDelivery?: boolean;
  rushFeePercentage: number;
  specialRequirements?: string;

  // Step 4: Client Info
  fullName: string;
  email: string;
  phone: string;
  organizationOrCouple?: string;
  notes?: string;
  createAccount?: boolean;

  // Step 5: Payment
  paymentChoice: PaymentChoice;
}

export interface BookingPriceCalculation {
  basePrice: number;
  creativeDirectionPrice: number;
  rushFeeAmount: number;
  travelNoteRequired: boolean;
  totalAmount: number;
  depositAmount: number; // 70% of total
  balanceDue: number; // 30% if deposit selected, or 0 if 100% paid
  amountToPayNow: number;
}

export interface BookingRecord {
  id: string;
  bookingCode: string;
  createdAt: string;
  serviceCategory: ServiceCategory;
  serviceTitle: string;
  eventDate: string;
  eventSlot: string;
  eventLocation: string;
  outsideAbuja: boolean;
  creativeDirection: string;
  totalAmount: number;
  depositAmount: number;
  balanceDue: number;
  paymentChoice: PaymentChoice;
  paymentStatus: 'deposit_paid' | 'fully_paid' | 'pending';
  bookingStatus: 'confirmed' | 'pending_review' | 'completed' | 'cancelled';
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  organizationOrCouple?: string;
  notes?: string;
  paystackReference?: string;
  emailDispatched?: boolean;
}

export interface AppNotification {
  id: string;
  bookingId?: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'booking' | 'payment' | 'reminder' | 'system';
}

export interface VideoShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  category: MediaCategory;
  linkedServiceId: string;
  linkedServiceCategory: ServiceCategory;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  startAtSeconds?: number;
  description: string;
  highlights: string[];
}

export interface PhotoGalleryItem {
  id: string;
  title: string;
  category: MediaCategory;
  linkedServiceCategory: ServiceCategory;
  linkedServiceId: string;
  imageUrl: string;
  caption: string;
  featured?: boolean;
}
