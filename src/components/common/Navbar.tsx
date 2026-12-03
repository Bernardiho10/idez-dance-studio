import React, { useState, useEffect } from 'react';
import { useBooking } from '../../contexts/BookingContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';
import { Bell, Calendar, User, Shield, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenTerms: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerms }) => {
  const { openWizardWithService } = useBooking();
  const { unreadCount, setIsDrawerOpen } = useNotifications();
  const { role, setIsPortalOpen, setIsAdminDashboardOpen, loginAsAdmin } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Signature Shows', href: '#signature-shows' },
    { name: 'Reels', href: '#videos' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Rate Cards', href: '#services' },
    { name: 'Calculator', href: '#rates' },
  ];

  return (
    <header className="sticky top-3 z-50 w-full px-4 sm:px-6 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto rounded-full px-4 sm:px-6 py-2.5 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#09070d]/92 backdrop-blur-2xl border border-champagne-400/20 shadow-[0_20px_50px_rgba(0,0,0,0.85)]'
            : 'bg-[#0b0910]/70 backdrop-blur-xl border border-white/[0.08]'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <img
              src="/media/brand/idez-logo.png"
              alt="iDez Entertainment"
              className="w-9 h-9 rounded-full object-contain shadow-md shadow-[#ed1b35]/30 ring-1 ring-champagne-400/25 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="font-luxury text-sm sm:text-base font-bold text-[#f8f4ee] tracking-[0.12em] leading-none">
                iDez
              </span>
              <span className="text-[10px] text-champagne-300/75 tracking-[0.22em] uppercase mt-0.5 leading-none">
                Entertainment
              </span>
            </div>
          </a>

          {/* Clean Quiet Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-champagne-200 transition-colors tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onOpenTerms}
              className="text-zinc-400 hover:text-champagne-300 transition-colors tracking-wide"
            >
              Terms
            </button>
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-2 rounded-full text-zinc-400 hover:text-[#f8f4ee] hover:bg-white/[0.06] transition-colors"
              title="Notifications"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#ed1b35] text-white text-[9px] font-bold min-w-[14px] h-[14px] px-0.5 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsPortalOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors"
            >
              <User className="w-3.5 h-3.5 text-champagne-300" />
              <span>My Bookings</span>
            </button>

            <button
              onClick={() => {
                if (role !== 'admin') loginAsAdmin();
                setIsAdminDashboardOpen(true);
              }}
              className="hidden md:flex p-2 rounded-full text-zinc-500 hover:text-champagne-300 hover:bg-white/[0.05] transition-colors"
              title="Studio Admin"
              aria-label="Studio Admin"
            >
              <Shield className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => openWizardWithService()}
              className="btn-shimmer px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#c4122a] hover:from-[#f42b44] hover:to-[#d81630] text-white text-xs font-semibold tracking-wide shadow-lg shadow-[#ed1b35]/25 transition-all flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/[0.06]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-2 max-w-6xl mx-auto rounded-3xl bg-[#0c0a10]/96 backdrop-blur-2xl border border-champagne-400/20 p-5 space-y-4 shadow-2xl"
          >
            <div className="space-y-1 pb-3 border-b border-white/[0.08]">
              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2.5 text-sm text-zinc-200 hover:text-champagne-200"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerms();
                }}
                className="flex items-center justify-between w-full py-2.5 text-sm text-champagne-300"
              >
                <span>Deposit Policy & Terms</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsPortalOpen(true);
                }}
                className="py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-center text-xs font-medium text-zinc-200"
              >
                My Bookings
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (role !== 'admin') loginAsAdmin();
                  setIsAdminDashboardOpen(true);
                }}
                className="py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-center text-xs font-medium text-zinc-300"
              >
                Studio Admin
              </button>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openWizardWithService();
              }}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#c4122a] text-center text-xs font-semibold text-white shadow-lg shadow-[#ed1b35]/30"
            >
              Book a Date Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
