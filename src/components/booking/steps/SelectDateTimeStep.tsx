import React, { useState } from 'react';
import { useBooking } from '../../../contexts/BookingContext';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isToday,
  isPast,
  startOfWeek,
  endOfWeek,
  differenceInDays,
  parseISO,
} from 'date-fns';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Lock,
  CheckCircle2,
} from 'lucide-react';

/**
 * Adapted from localmedicaldiary/frontend/src/components/booking/SelectDateTimeStep.tsx
 * Synced live with Admin blocked dates and existing bookings.
 */
export const SelectDateTimeStep: React.FC = () => {
  const { formData, updateFormData, nextStep, prevStep, blockedDates, bookings } = useBooking();
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const TIME_SLOTS = [
    '09:00 - 11:00 (Morning Rehearsal / Show)',
    '11:30 - 13:30 (Midday Session)',
    '14:00 - 16:00 (Afternoon Rehearsal)',
    '16:30 - 18:30 (Evening Event / Reception Entry)',
    '19:00 - 22:00 (Prime Gala / Night Wedding Reception)',
  ];

  const bookedSlotsOnSelectedDate = formData.selectedDate
    ? bookings
        .filter((b) => b.eventDate === formData.selectedDate && b.bookingStatus !== 'cancelled')
        .map((b) => b.eventSlot)
    : [];

  const handleDateClick = (day: Date) => {
    const dateStr = format(day, 'yyyy-MM-dd');
    if ((isPast(day) && !isToday(day)) || blockedDates.includes(dateStr)) return;

    const takenOnDate = bookings
      .filter((b) => b.eventDate === dateStr && b.bookingStatus !== 'cancelled')
      .map((b) => b.eventSlot);

    const firstOpenSlot =
      TIME_SLOTS.find((slot) => !takenOnDate.includes(slot)) || TIME_SLOTS[3];

    updateFormData({
      selectedDate: dateStr,
      selectedSlot:
        formData.selectedSlot && !takenOnDate.includes(formData.selectedSlot)
          ? formData.selectedSlot
          : firstOpenSlot,
    });
  };

  const selectedDateObj = formData.selectedDate ? parseISO(formData.selectedDate) : null;
  const daysUntil = selectedDateObj ? differenceInDays(selectedDateObj, new Date()) : null;
  const isRushNotice = daysUntil !== null && daysUntil >= 0 && daysUntil <= 7;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-white font-editorial">
          Step 2: Pick Your Event or Rehearsal Date
        </h3>
        <p className="text-xs text-zinc-300 mt-1">
          Live availability synced with our studio calendar. Dates blocked by studio management or
          already reserved slots are clearly marked.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Calendar Grid */}
        <div className="lg:col-span-7 glass-card p-5 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <h4 className="font-semibold text-white text-base font-luxury">
              {format(currentMonth, 'MMMM yyyy')}
            </h4>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white"
                aria-label="Next month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center py-2 text-[11px] font-mono text-zinc-400 uppercase">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, idx) => {
              const dateStr = format(day, 'yyyy-MM-dd');
              const isSelected = selectedDateObj && isSameDay(day, selectedDateObj);
              const isCurrentDay = isToday(day);
              const isPastDay = isPast(day) && !isCurrentDay;
              const isBlocked = blockedDates.includes(dateStr);
              const hasBooking = bookings.some(
                (b) => b.eventDate === dateStr && b.bookingStatus !== 'cancelled'
              );
              const isCurrentMonthDay = day.getMonth() === currentMonth.getMonth();

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isPastDay || isBlocked}
                  onClick={() => handleDateClick(day)}
                  title={isBlocked ? 'Date blocked by studio' : hasBooking ? 'Partially booked' : 'Available'}
                  className={`aspect-square p-1 rounded-xl text-xs font-semibold flex flex-col items-center justify-center transition-all relative ${
                    isSelected
                      ? 'bg-[#ed1b35] text-white shadow-lg shadow-[#ed1b35]/35 scale-105'
                      : isBlocked
                      ? 'bg-rose-950/35 text-rose-400/60 border border-rose-500/20 cursor-not-allowed line-through'
                      : isPastDay
                      ? 'text-zinc-600 opacity-25 cursor-not-allowed'
                      : isCurrentDay
                      ? 'bg-white/10 text-champagne-200 border border-champagne-400/40'
                      : isCurrentMonthDay
                      ? 'text-zinc-200 hover:bg-white/10 hover:text-white'
                      : 'text-zinc-500 opacity-40 hover:bg-white/5'
                  }`}
                >
                  <span>{format(day, 'd')}</span>
                  {isBlocked && <Lock className="w-2.5 h-2.5 mt-0.5 text-rose-400/70" />}
                  {!isBlocked && hasBooking && !isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-champagne-400 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-4 pt-3 border-t border-white/[0.07] flex flex-wrap items-center gap-4 text-[10px] font-mono text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-[#ed1b35]" /> Selected
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-champagne-400" /> Existing Booking
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-rose-400" /> Blocked by Studio
            </span>
          </div>
        </div>

        {/* Time Slot Picker */}
        <div className="lg:col-span-5 space-y-4">
          <label className="block text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-300">
            Available Time Slots
          </label>

          <div className="space-y-2">
            {TIME_SLOTS.map((slot, index) => {
              const isTaken = bookedSlotsOnSelectedDate.includes(slot);
              const isSlotSelected = formData.selectedSlot === slot && !isTaken;

              return (
                <button
                  key={index}
                  type="button"
                  disabled={isTaken}
                  onClick={() => updateFormData({ selectedSlot: slot })}
                  className={`w-full p-3 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between gap-2 ${
                    isTaken
                      ? 'bg-white/[0.02] border-white/5 text-zinc-500 cursor-not-allowed line-through'
                      : isSlotSelected
                      ? 'bg-[#ed1b35]/15 border-[#ed1b35] text-white font-semibold'
                      : 'bg-brand-card border-white/10 text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Clock className="w-3.5 h-3.5 text-[#ed1b35] shrink-0" />
                    <span className="truncate">{slot}</span>
                  </div>
                  {isTaken ? (
                    <span className="text-[10px] font-mono text-rose-400 shrink-0 no-underline">
                      Booked
                    </span>
                  ) : isSlotSelected ? (
                    <CheckCircle2 className="w-4 h-4 text-champagne-300 shrink-0" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {isRushNotice && (
            <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold">
                  Short-Notice Date Selected ({daysUntil} days away)
                </strong>
                <span>
                  Per official iDez T&C, projects requiring delivery within 7 days attract a 20–50%
                  rush fee (25% applied in estimate).
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Nav Controls */}
      <div className="pt-4 flex items-center justify-between border-t border-white/10">
        <button
          onClick={prevStep}
          className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Package
        </button>

        <button
          onClick={nextStep}
          disabled={!formData.selectedDate || !formData.selectedSlot}
          className="px-8 py-3 rounded-full bg-[#ed1b35] hover:bg-[#f42b44] disabled:opacity-45 text-white font-semibold text-xs shadow-lg shadow-[#ed1b35]/25 transition-all flex items-center gap-2"
        >
          <span>Continue to Customization</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
