import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useBooking } from '../../contexts/BookingContext';
import { useNotifications } from '../../contexts/NotificationContext';
import {
  X,
  ShieldCheck,
  Ban,
  Filter,
  Lock,
  Plus,
  Bell,
  CheckCircle2,
  CreditCard,
} from 'lucide-react';

export const AdminDashboardModal: React.FC = () => {
  const { isAdminDashboardOpen, setIsAdminDashboardOpen } = useAuth();
  const {
    bookings,
    blockedDates,
    blockDate,
    unblockDate,
    markBalancePaid,
    updateBookingStatus,
  } = useBooking();
  const { addNotification } = useNotifications();

  const [statusFilter, setStatusFilter] = useState<'all' | 'deposit_paid' | 'fully_paid'>('all');
  const [newBlockDate, setNewBlockDate] = useState('');

  if (!isAdminDashboardOpen) return null;

  const totalBookingsCount = bookings.length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);
  const totalCollected = bookings.reduce(
    (sum, b) => sum + (b.paymentStatus === 'fully_paid' ? b.totalAmount : b.depositAmount),
    0
  );
  const totalOutstanding = bookings.reduce((sum, b) => sum + b.balanceDue, 0);

  const filteredBookings =
    statusFilter === 'all' ? bookings : bookings.filter((b) => b.paymentStatus === statusFilter);

  const handleBlockDate = () => {
    if (newBlockDate && !blockedDates.includes(newBlockDate)) {
      blockDate(newBlockDate);
      addNotification(
        'Calendar Date Blocked',
        `Date ${newBlockDate} is now locked from public bookings on the live calendar.`,
        'system'
      );
      setNewBlockDate('');
    }
  };

  const handleSendReminder = (bookingCode: string, clientName: string, eventDate: string) => {
    addNotification(
      `Rehearsal & Event Reminder Sent (${bookingCode})`,
      `Email & in-app reminder dispatched to ${clientName} ahead of ${eventDate}.`,
      'reminder'
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/88 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6">
      <div className="glass-panel w-full max-w-5xl rounded-3xl border border-champagne-400/20 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src="/media/brand/idez-logo.png"
              alt="iDez"
              className="w-10 h-10 rounded-full object-contain"
            />
            <div>
              <h2 className="text-xl font-semibold text-white font-editorial">
                iDez Studio Admin Console
              </h2>
              <p className="text-xs text-zinc-400">
                Manage reservations, verify 70% deposits, send client reminders & block calendar
                dates
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAdminDashboardOpen(false)}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close admin dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-card p-4 rounded-2xl border border-white/10 space-y-1">
              <span className="text-[11px] text-zinc-400 block">Total Bookings</span>
              <div className="text-2xl font-bold font-mono text-white">{totalBookingsCount}</div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-white/10 space-y-1">
              <span className="text-[11px] text-zinc-400 block">Total Agreed Value</span>
              <div className="text-xl font-bold font-mono text-champagne-200">
                ₦{totalRevenue.toLocaleString()}
              </div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] space-y-1">
              <span className="text-[11px] text-emerald-300 block">Collected via Paystack</span>
              <div className="text-xl font-bold font-mono text-emerald-400">
                ₦{totalCollected.toLocaleString()}
              </div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-champagne-400/25 bg-champagne-400/[0.06] space-y-1">
              <span className="text-[11px] text-champagne-200 block">Outstanding (30%)</span>
              <div className="text-xl font-bold font-mono text-champagne-200">
                ₦{totalOutstanding.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Live Calendar Blocker (Synced directly with Booking Calendar) */}
          <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
              <Ban className="w-4 h-4 text-[#ed1b35]" />
              Live Calendar Date Blocker (Synced Instantly with Booking Wizard)
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="date"
                value={newBlockDate}
                onChange={(e) => setNewBlockDate(e.target.value)}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#120e18] border border-white/15 text-white text-xs focus:outline-none focus:border-champagne-400"
              />
              <button
                type="button"
                onClick={handleBlockDate}
                className="w-full sm:w-auto px-5 py-2 rounded-full bg-[#ed1b35] hover:bg-[#f42b44] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Block Date
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {blockedDates.map((date) => (
                <span
                  key={date}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-200"
                >
                  <Lock className="w-3 h-3 text-[#ed1b35]" />
                  <span>{date}</span>
                  <button
                    onClick={() => unblockDate(date)}
                    className="text-zinc-400 hover:text-white ml-1 font-bold"
                    title="Unblock date"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Reservations Table */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-xs font-mono font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-champagne-300" />
                Client Reservations ({filteredBookings.length})
              </h3>

              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-zinc-400" />
                {(['all', 'deposit_paid', 'fully_paid'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setStatusFilter(f)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      statusFilter === f
                        ? 'bg-[#ed1b35] text-white'
                        : 'bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {f === 'all' ? 'All' : f === 'deposit_paid' ? '70% Deposit' : '100% Paid'}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl border border-white/10 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/[0.04] border-b border-white/10 text-zinc-400 font-mono uppercase text-[10px]">
                  <tr>
                    <th className="p-3.5">Code</th>
                    <th className="p-3.5">Client</th>
                    <th className="p-3.5">Experience</th>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5">Payment</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-3.5 font-mono font-bold text-champagne-200">
                        {b.bookingCode}
                      </td>
                      <td className="p-3.5">
                        <strong className="text-white block">{b.clientName}</strong>
                        <span className="text-[11px] text-zinc-400 block">{b.clientPhone}</span>
                      </td>
                      <td className="p-3.5">
                        <span className="text-zinc-200 block font-medium">{b.serviceTitle}</span>
                        <span className="text-[10px] text-zinc-400">{b.creativeDirection}</span>
                      </td>
                      <td className="p-3.5">
                        <span className="text-white font-mono block">{b.eventDate}</span>
                        <span className="text-[10px] text-zinc-400 block truncate max-w-[140px]">
                          {b.eventSlot}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            b.paymentStatus === 'fully_paid'
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-champagne-400/15 text-champagne-200'
                          }`}
                        >
                          {b.paymentStatus === 'fully_paid'
                            ? '100% Paid'
                            : `70% · Bal ₦${b.balanceDue.toLocaleString()}`}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {b.balanceDue > 0 && (
                            <button
                              onClick={() => {
                                markBalancePaid(b.bookingCode);
                                addNotification(
                                  `Balance Cleared (${b.bookingCode})`,
                                  `Admin marked remaining balance paid for ${b.clientName}.`,
                                  'payment'
                                );
                              }}
                              className="px-2.5 py-1 rounded-full bg-emerald-600/80 hover:bg-emerald-500 text-white text-[10px] font-semibold flex items-center gap-1"
                              title="Mark 30% balance received"
                            >
                              <CreditCard className="w-3 h-3" /> Mark Paid
                            </button>
                          )}
                          {b.bookingStatus !== 'completed' && (
                            <button
                              onClick={() => {
                                updateBookingStatus(b.bookingCode, 'completed');
                                addNotification(
                                  `Show Completed (${b.bookingCode})`,
                                  `${b.serviceTitle} marked completed.`,
                                  'booking'
                                );
                              }}
                              className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-emerald-300"
                              title="Mark performance completed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            onClick={() =>
                              handleSendReminder(b.bookingCode, b.clientName, b.eventDate)
                            }
                            className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-champagne-300"
                            title="Send rehearsal reminder notification"
                          >
                            <Bell className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/[0.03] border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-zinc-400">iDez Entertainment Studio Management</span>
          <button
            onClick={() => setIsAdminDashboardOpen(false)}
            className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-semibold"
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
