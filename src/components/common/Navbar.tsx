import React, { useState, useEffect, useRef } from 'react';
import { useBooking } from '../../contexts/BookingContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';
import { Bell, Calendar, User, Shield, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenTerms: () => void;
}

const NAV_LINKS = [
  { id: 'signature-shows', name: 'Shows', href: '#signature-shows' },
  { id: 'videos', name: 'Reels', href: '#videos' },
  { id: 'gallery', name: 'Gallery', href: '#gallery' },
  { id: 'services', name: 'Rates', href: '#services' },
  { id: 'rates', name: 'Calculator', href: '#rates' },
];

/**
 * Full-width architectural luxury header.
 * Flush top-edge bar (zero awkward floating pill), single semantic <nav>,
 * active section indicator, WCAG 44px mobile tap targets, and Escape-dismissible drawer.
 */
export const Navbar: React.FC<NavbarProps> = ({ onOpenTerms }) => {
  const { openWizardWithService } = useBooking();
  const { unreadCount, setIsDrawerOpen } = useNotifications();
  const { role, setIsPortalOpen, setIsAdminDashboardOpen, loginAsAdmin } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Subtle backdrop transition on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scrollspy for active section underline indicator (WCAG non-color underline + aria-current)
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll & support Escape key when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Accessible skip link for keyboard & screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#f3d98b] focus:text-[#060508] focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
          isScrolled
            ? 'bg-[#060508]/92 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.65)]'
            : 'bg-[#060508]/70 backdrop-blur-md border-b border-white/[0.04]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Left: Official iDez Brand Identity */}
          <a
            href="#"
            className="flex items-center gap-3 group shrink-0 min-h-[44px]"
            aria-label="iDez Entertainment Home"
          >
            <img
              src="/media/brand/idez-logo.webp"
              alt="iDez Entertainment"
              width={40}
              height={40}
              decoding="sync"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-contain shadow-md shadow-[#ed1b35]/25 ring-1 ring-champagne-400/25 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col leading-none">
              <span className="font-luxury text-base sm:text-lg font-bold text-[#f8f4ee] tracking-[0.1em]">
                iDez
              </span>
              <span className="text-[9px] sm:text-[10px] text-champagne-300/80 tracking-[0.22em] uppercase mt-0.5">
                Entertainment
              </span>
            </div>
          </a>

          {/* Center: Clean Editorial Primary Navigation (Desktop) */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive ? 'text-[#f8f4ee]' : 'text-zinc-300 hover:text-[#f8f4ee]'
                  }`}
                >
                  <span>{link.name}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-4 right-4 bottom-0.5 h-[1.5px] rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-champagne-300 opacity-100 scale-x-100'
                        : 'bg-champagne-300/60 opacity-0 scale-x-0'
                    }`}
                  />
                </a>
              );
            })}

            <button
              type="button"
              onClick={onOpenTerms}
              className="px-4 py-2 text-[13px] font-medium tracking-wide text-zinc-400 hover:text-champagne-200 transition-colors"
            >
              Terms
            </button>
          </nav>

          {/* Right: Clean, Spacious Action Controls (>=44px touch targets) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="relative w-11 h-11 rounded-full flex items-center justify-center text-zinc-300 hover:text-[#f8f4ee] hover:bg-white/[0.06] transition-colors"
              aria-label={
                unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'
              }
            >
              <Bell className="w-[18px] h-[18px]" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 bg-[#ed1b35] text-white text-[9px] font-bold min-w-[15px] h-[15px] px-1 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsPortalOpen(true)}
              className="hidden md:inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs font-medium text-zinc-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] transition-colors"
            >
              <User className="w-3.5 h-3.5 text-champagne-300" aria-hidden="true" />
              <span>My Bookings</span>
            </button>

            <button
              type="button"
              onClick={() => openWizardWithService()}
              className="btn-shimmer h-10 sm:h-11 px-4 sm:px-5 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] hover:from-[#f42b44] hover:to-[#d31630] text-white text-xs font-semibold tracking-wide shadow-md shadow-[#ed1b35]/25 transition-all inline-flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book Now</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-zinc-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Mobile Navigation Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[60] lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Drawer Sheet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 right-0 w-[min(86dvw,340px)] bg-[#0b0910] border-l border-champagne-400/20 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/media/brand/idez-logo.webp"
                      alt="iDez Entertainment"
                      width={34}
                      height={34}
                      className="w-8 h-8 rounded-full object-contain"
                    />
                    <span className="font-luxury text-sm font-bold text-[#f8f4ee] tracking-[0.14em] uppercase">
                      iDez Menu
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-11 h-11 rounded-full flex items-center justify-center text-zinc-300 hover:text-white bg-white/[0.05]"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Primary Links (48px generous touch rows) */}
                <nav aria-label="Mobile Primary" className="py-4 space-y-1">
                  {NAV_LINKS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between min-h-[48px] px-3 rounded-xl text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-white/[0.06] text-champagne-200 border-l-2 border-champagne-300'
                            : 'text-zinc-200 hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                      </a>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenTerms();
                    }}
                    className="w-full flex items-center justify-between min-h-[48px] px-3 rounded-xl text-sm font-medium text-champagne-300 hover:bg-white/[0.04]"
                  >
                    <span>Deposit Policy & Terms</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </nav>
              </div>

              {/* Drawer Footer Actions */}
              <div className="pt-5 border-t border-white/[0.08] space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsPortalOpen(true);
                  }}
                  className="w-full min-h-[46px] px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] text-sm font-medium text-[#f8f4ee] flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4 text-champagne-300" aria-hidden="true" />
                  <span>My Bookings & Balance</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openWizardWithService();
                  }}
                  className="w-full min-h-[48px] px-4 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] text-sm font-semibold text-white shadow-lg shadow-[#ed1b35]/30 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Reserve a Date</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (role !== 'admin') loginAsAdmin();
                    setIsAdminDashboardOpen(true);
                  }}
                  className="w-full min-h-[42px] text-xs text-zinc-400 hover:text-zinc-200 flex items-center justify-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Studio Admin Console</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
