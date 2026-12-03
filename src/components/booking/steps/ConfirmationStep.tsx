import React, { useState } from 'react';
import { useBooking } from '../../../contexts/BookingContext';
import { useAuth } from '../../../contexts/AuthContext';
import { CheckCircle2, Calendar, MapPin, Printer, User, Mail, ChevronDown, ChevronUp } from 'lucide-react';

export const ConfirmationStep: React.FC = () => {
  const { activeBooking, closeWizard, resetBooking } = useBooking();
  const { setIsPortalOpen } = useAuth();
  const [showEmailPreview, setShowEmailPreview] = useState(false);

  if (!activeBooking) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-sm text-zinc-400">No active booking found.</p>
        <button
          onClick={closeWizard}
          className="px-6 py-2.5 rounded-full bg-[#ed1b35] text-white text-xs font-semibold"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const paidAmount =
    activeBooking.paymentStatus === 'fully_paid'
      ? activeBooking.totalAmount
      : activeBooking.depositAmount;

  return (
    <div className="space-y-6">
      {/* Success Banner */}
      <div className="text-center space-y-3 py-3">
        <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-3xl font-semibold text-white font-editorial">
          Your Date Is Firmly Locked
        </h3>
        <p className="text-xs text-zinc-300 max-w-md mx-auto">
          Payment verified via Paystack. Confirmation email dispatched to{' '}
          <strong className="text-champagne-200">{activeBooking.clientEmail}</strong> and saved to
          your in-app notifications.
        </p>
      </div>

      {/* Branded Booking Voucher */}
      <div className="glass-card rounded-2xl p-6 border border-champagne-400/25 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/media/brand/idez-logo.png"
              alt="iDez Entertainment"
              className="w-10 h-10 rounded-full object-contain"
            />
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-champagne-300 block">
                Booking Tracking Code
              </span>
              <div className="text-xl font-mono font-bold text-white">
                {activeBooking.bookingCode}
              </div>
            </div>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold self-start sm:self-center ${
              activeBooking.paymentStatus === 'fully_paid'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-champagne-400/15 text-champagne-200 border border-champagne-400/35'
            }`}
          >
            {activeBooking.paymentStatus === 'fully_paid'
              ? '100% Fully Paid'
              : '70% Deposit Confirmed'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-zinc-400 block text-[11px]">Experience / Package</span>
            <strong className="text-white text-sm block mt-0.5">{activeBooking.serviceTitle}</strong>
          </div>
          <div>
            <span className="text-zinc-400 block text-[11px]">Reserved Date & Slot</span>
            <div className="flex items-center gap-1.5 mt-0.5 text-white font-semibold">
              <Calendar className="w-3.5 h-3.5 text-[#ed1b35]" />
              <span>
                {activeBooking.eventDate} ({activeBooking.eventSlot})
              </span>
            </div>
          </div>
          <div>
            <span className="text-zinc-400 block text-[11px]">Event Location</span>
            <div className="flex items-center gap-1.5 mt-0.5 text-white">
              <MapPin className="w-3.5 h-3.5 text-champagne-300" />
              <span>{activeBooking.eventLocation}</span>
            </div>
          </div>
          <div>
            <span className="text-zinc-400 block text-[11px]">Paystack Reference</span>
            <span className="text-zinc-200 font-mono mt-0.5 block">
              {activeBooking.paystackReference}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.06] space-y-1.5 text-xs">
          <div className="flex justify-between text-zinc-300">
            <span>Total Agreed Value</span>
            <span className="font-mono font-semibold text-white">
              ₦{activeBooking.totalAmount.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-zinc-300">
            <span>Paid Today</span>
            <span className="font-mono font-semibold text-emerald-400">
              ₦{paidAmount.toLocaleString()}
            </span>
          </div>
          {activeBooking.balanceDue > 0 && (
            <div className="flex justify-between text-champagne-200 pt-1.5 border-t border-white/10">
              <span>Balance Payable Before Event Date</span>
              <span className="font-mono font-bold">
                ₦{activeBooking.balanceDue.toLocaleString()}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Email Preview Accordion */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowEmailPreview(!showEmailPreview)}
          className="w-full px-4 py-3 flex items-center justify-between text-xs text-zinc-200 hover:bg-white/[0.04] transition-colors"
        >
          <span className="flex items-center gap-2 font-medium">
            <Mail className="w-4 h-4 text-champagne-300" />
            View Dispatched Confirmation Email ({activeBooking.clientEmail})
          </span>
          {showEmailPreview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showEmailPreview && (
          <div className="p-5 border-t border-white/10 bg-[#0b0910] text-xs space-y-3 text-zinc-300">
            <div className="text-[11px] font-mono text-zinc-400 space-y-0.5 pb-2 border-b border-white/10">
              <p>
                <strong>From:</strong> iDez Entertainment &lt;bookings@idez-entertainment.com&gt;
              </p>
              <p>
                <strong>To:</strong> {activeBooking.clientName} &lt;{activeBooking.clientEmail}&gt;
              </p>
              <p>
                <strong>Subject:</strong> Booking Confirmed — {activeBooking.bookingCode} (
                {activeBooking.serviceTitle})
              </p>
            </div>
            <p>Hello {activeBooking.clientName},</p>
            <p className="leading-relaxed">
              Thank you for choosing <strong>iDez Entertainment</strong>. Your date{' '}
              <strong>{activeBooking.eventDate}</strong> ({activeBooking.eventSlot}) is confirmed
              for <strong>{activeBooking.serviceTitle}</strong>.
            </p>
            <p className="leading-relaxed">
              Amount received: <strong>₦{paidAmount.toLocaleString()}</strong>.{' '}
              {activeBooking.balanceDue > 0
                ? `Your remaining 30% balance of ₦${activeBooking.balanceDue.toLocaleString()} is payable before your event date via your Client Portal.`
                : 'Your booking is 100% paid in full — zero balance remaining.'}
            </p>
            <p className="text-zinc-400">
              Our creative coordinator in Abuja will reach out shortly to align rehearsals, music
              editing, and styling details.
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={() => window.print()}
          className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-semibold flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" /> Print / Save Voucher
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => {
              closeWizard();
              setIsPortalOpen(true);
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center justify-center gap-2"
          >
            <User className="w-4 h-4 text-champagne-300" /> My Bookings
          </button>

          <button
            onClick={() => {
              resetBooking();
              closeWizard();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#ed1b35] hover:bg-[#f42b44] text-white text-xs font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
