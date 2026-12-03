import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import {
  BookingFormState,
  BookingPriceCalculation,
  ServiceCategory,
  BookingRecord,
} from '../types';
import { ALL_SERVICES, CREATIVE_DIRECTION_OPTIONS } from '../data/rateCards';
import { differenceInDays, parseISO } from 'date-fns';

interface BookingContextType {
  // Wizard State
  step: number;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  formData: BookingFormState;
  updateFormData: (updates: Partial<BookingFormState>) => void;
  resetBooking: () => void;

  // Pricing Calculation
  pricing: BookingPriceCalculation;

  // Bookings & Calendar Availability (Shared between Booking Wizard, Client Portal & Admin Console)
  bookings: BookingRecord[];
  blockedDates: string[];
  blockDate: (date: string) => void;
  unblockDate: (date: string) => void;
  activeBooking: BookingRecord | null;
  setActiveBooking: (b: BookingRecord | null) => void;
  createBooking: () => Promise<BookingRecord>;
  markBalancePaid: (bookingCode: string) => void;
  updateBookingStatus: (bookingCode: string, status: BookingRecord['bookingStatus']) => void;

  // Modal State
  isWizardOpen: boolean;
  openWizardWithService: (
    serviceId?: string,
    category?: ServiceCategory,
    prefill?: Partial<BookingFormState>
  ) => void;
  closeWizard: () => void;
}

const INITIAL_FORM_DATA: BookingFormState = {
  selectedCategory: 'wedding',
  selectedServiceId: 'wed-signature-package',
  selectedDate: null,
  selectedSlot: null,
  creativeDirection: 'none',
  eventLocation: 'abuja',
  eventCity: 'Abuja',
  performerCount: 4,
  isRushDelivery: false,
  rushFeePercentage: 0,
  specialRequirements: '',
  fullName: '',
  email: '',
  phone: '',
  organizationOrCouple: '',
  notes: '',
  createAccount: false,
  paymentChoice: 'deposit_70',
};

const DEFAULT_BLOCKED_DATES = ['2026-12-25', '2027-01-01'];

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<BookingFormState>(INITIAL_FORM_DATA);
  const [isWizardOpen, setIsWizardOpen] = useState<boolean>(false);
  const [activeBooking, setActiveBooking] = useState<BookingRecord | null>(null);

  // Persisted blocked calendar dates (synced with Go backend when running)
  const [blockedDates, setBlockedDates] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('idez_blocked_dates');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return DEFAULT_BLOCKED_DATES;
  });

  // Persisted bookings (synced with Go backend when running)
  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem('idez_bookings');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: 'sample-1',
        bookingCode: 'IDEZ-2026-9042',
        createdAt: new Date().toISOString(),
        serviceCategory: 'wedding',
        serviceTitle: 'Signature Wedding Dance Experience Package',
        eventDate: '2026-12-19',
        eventSlot: '16:30 - 18:30 (Evening Event / Reception Entry)',
        eventLocation: 'Abuja (Within FCT)',
        outsideAbuja: false,
        creativeDirection: 'Full Creative Direction',
        totalAmount: 2000000,
        depositAmount: 1400000,
        balanceDue: 600000,
        paymentChoice: 'deposit_70',
        paymentStatus: 'deposit_paid',
        bookingStatus: 'confirmed',
        clientName: 'Ngozi & Tunde Adeleke',
        clientEmail: 'ngozi@example.com',
        clientPhone: '0803 123 4567',
        organizationOrCouple: 'Adeleke Wedding 2026',
        notes: 'Grand entourage entrance followed by black-tie afterparty takeover.',
        paystackReference: 'PSTK-DEMO-9042',
        emailDispatched: true,
      },
    ];
  });

  // Optionally hydrate from Go backend if available locally
  useEffect(() => {
    let active = true;
    fetch('/api/availability')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.blockedDates && Array.isArray(data.blockedDates)) {
          setBlockedDates((prev) => Array.from(new Set([...prev, ...data.blockedDates])));
        }
      })
      .catch(() => {
        // Static/Vercel mode: rely cleanly on localStorage state
      });
    return () => {
      active = false;
    };
  }, []);

  const saveBookings = (newBookings: BookingRecord[]) => {
    setBookings(newBookings);
    try {
      localStorage.setItem('idez_bookings', JSON.stringify(newBookings));
    } catch {
      // ignore
    }
  };

  const saveBlockedDates = (dates: string[]) => {
    setBlockedDates(dates);
    try {
      localStorage.setItem('idez_blocked_dates', JSON.stringify(dates));
    } catch {
      // ignore
    }
  };

  const blockDate = (date: string) => {
    if (!date || blockedDates.includes(date)) return;
    const next = [...blockedDates, date].sort();
    saveBlockedDates(next);
    fetch('/api/admin/calendar/block', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date }),
    }).catch(() => {});
  };

  const unblockDate = (date: string) => {
    saveBlockedDates(blockedDates.filter((d) => d !== date));
  };

  const updateFormData = (updates: Partial<BookingFormState>) => {
    setFormData((prev) => {
      const next = { ...prev, ...updates };

      if (next.selectedDate) {
        try {
          const daysUntil = differenceInDays(parseISO(next.selectedDate), new Date());
          if (daysUntil >= 0 && daysUntil <= 7) {
            next.isRushDelivery = true;
            next.rushFeePercentage = 25;
          } else {
            next.isRushDelivery = false;
            next.rushFeePercentage = 0;
          }
        } catch {
          // ignore
        }
      }

      return next;
    });
  };

  const pricing = useMemo<BookingPriceCalculation>(() => {
    const service = ALL_SERVICES.find((s) => s.id === formData.selectedServiceId);
    const basePrice = service ? service.startingPrice : 0;

    const cdOption = CREATIVE_DIRECTION_OPTIONS.find((cd) => cd.id === formData.creativeDirection);
    const creativeDirectionPrice = cdOption ? cdOption.price : 0;

    const subtotal = basePrice + creativeDirectionPrice;

    // Rush fee (20–50% within 7 days per official T&C; 25% standard estimate)
    const rushFeeAmount = formData.isRushDelivery
      ? Math.round(subtotal * (formData.rushFeePercentage / 100))
      : 0;

    const totalAmount = subtotal + rushFeeAmount;
    const depositAmount = Math.round(totalAmount * 0.7);
    const balanceDue = formData.paymentChoice === 'deposit_70' ? totalAmount - depositAmount : 0;
    const amountToPayNow = formData.paymentChoice === 'deposit_70' ? depositAmount : totalAmount;

    return {
      basePrice,
      creativeDirectionPrice,
      rushFeeAmount,
      travelNoteRequired: formData.eventLocation === 'outside_abuja',
      totalAmount,
      depositAmount,
      balanceDue,
      amountToPayNow,
    };
  }, [formData]);

  const nextStep = () => setStep((s) => Math.min(s + 1, 6));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const resetBooking = () => {
    setFormData(INITIAL_FORM_DATA);
    setStep(1);
    setActiveBooking(null);
  };

  const openWizardWithService = (
    serviceId?: string,
    category?: ServiceCategory,
    prefill?: Partial<BookingFormState>
  ) => {
    setFormData((prev) => {
      const next = { ...prev, ...prefill };
      if (serviceId) {
        const s = ALL_SERVICES.find((x) => x.id === serviceId);
        if (s) {
          next.selectedServiceId = s.id;
          next.selectedCategory = s.category;
        }
      } else if (category) {
        next.selectedCategory = category;
        const firstInCat = ALL_SERVICES.find((x) => x.category === category);
        if (firstInCat) next.selectedServiceId = firstInCat.id;
      }
      return next;
    });
    setStep(1);
    setIsWizardOpen(true);
  };

  const closeWizard = () => {
    setIsWizardOpen(false);
  };

  const createBooking = async (): Promise<BookingRecord> => {
    const service = ALL_SERVICES.find((s) => s.id === formData.selectedServiceId);
    const cdOption = CREATIVE_DIRECTION_OPTIONS.find((c) => c.id === formData.creativeDirection);
    const fallbackCode = `IDEZ-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    let backendRecord: Partial<BookingRecord> | null = null;
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceCategory: formData.selectedCategory,
          serviceTitle: service?.title || 'Dance Performance Experience',
          eventDate: formData.selectedDate || new Date().toISOString().split('T')[0],
          eventSlot: formData.selectedSlot || '16:30 - 18:30 (Evening Event / Reception Entry)',
          eventLocation:
            formData.eventLocation === 'outside_abuja'
              ? `Outside Abuja (${formData.eventCity || 'Other State'})`
              : 'Abuja (Within FCT)',
          outsideAbuja: formData.eventLocation === 'outside_abuja',
          creativeDirection: cdOption?.title || 'Performance Only',
          basePrice: pricing.basePrice,
          creativePrice: pricing.creativeDirectionPrice,
          paymentChoice: formData.paymentChoice,
          clientName: formData.fullName,
          clientEmail: formData.email,
          clientPhone: formData.phone,
          organizationOrCouple: formData.organizationOrCouple,
          notes: formData.notes,
        }),
      });
      if (res.ok) {
        backendRecord = await res.json();
      }
    } catch {
      // Static/Vercel deployment fallback
    }

    const newRecord: BookingRecord = {
      id: backendRecord?.id || `booking-${Date.now()}`,
      bookingCode: backendRecord?.bookingCode || fallbackCode,
      createdAt: new Date().toISOString(),
      serviceCategory: formData.selectedCategory,
      serviceTitle: service?.title || 'Dance Performance Experience',
      eventDate: formData.selectedDate || new Date().toISOString().split('T')[0],
      eventSlot: formData.selectedSlot || '16:30 - 18:30 (Evening Event / Reception Entry)',
      eventLocation:
        formData.eventLocation === 'outside_abuja'
          ? `Outside Abuja (${formData.eventCity || 'Other State'})`
          : 'Abuja (Within FCT)',
      outsideAbuja: formData.eventLocation === 'outside_abuja',
      creativeDirection: cdOption?.title || 'Performance Only',
      totalAmount: pricing.totalAmount,
      depositAmount: pricing.depositAmount,
      balanceDue: pricing.balanceDue,
      paymentChoice: formData.paymentChoice,
      paymentStatus: formData.paymentChoice === 'full_100' ? 'fully_paid' : 'deposit_paid',
      bookingStatus: 'confirmed',
      clientName: formData.fullName,
      clientEmail: formData.email,
      clientPhone: formData.phone,
      organizationOrCouple: formData.organizationOrCouple,
      notes: formData.notes,
      paystackReference:
        backendRecord?.paystackReference ||
        `PSTK-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      emailDispatched: true,
    };

    const updated = [newRecord, ...bookings];
    saveBookings(updated);
    setActiveBooking(newRecord);
    return newRecord;
  };

  const markBalancePaid = (bookingCode: string) => {
    const updated = bookings.map((b) =>
      b.bookingCode === bookingCode
        ? { ...b, paymentStatus: 'fully_paid' as const, balanceDue: 0 }
        : b
    );
    saveBookings(updated);
    if (activeBooking && activeBooking.bookingCode === bookingCode) {
      setActiveBooking({
        ...activeBooking,
        paymentStatus: 'fully_paid',
        balanceDue: 0,
      });
    }
    fetch(`/api/bookings/${bookingCode}/pay-balance`, { method: 'POST' }).catch(() => {});
  };

  const updateBookingStatus = (bookingCode: string, status: BookingRecord['bookingStatus']) => {
    const updated = bookings.map((b) =>
      b.bookingCode === bookingCode ? { ...b, bookingStatus: status } : b
    );
    saveBookings(updated);
    if (activeBooking && activeBooking.bookingCode === bookingCode) {
      setActiveBooking({ ...activeBooking, bookingStatus: status });
    }
  };

  return (
    <BookingContext.Provider
      value={{
        step,
        setStep,
        nextStep,
        prevStep,
        formData,
        updateFormData,
        resetBooking,
        pricing,
        bookings,
        blockedDates,
        blockDate,
        unblockDate,
        activeBooking,
        setActiveBooking,
        createBooking,
        markBalancePaid,
        updateBookingStatus,
        isWizardOpen,
        openWizardWithService,
        closeWizard,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within a BookingProvider');
  return context;
};
