import React from 'react';
import { Phone, Mail, MapPin, Instagram, Youtube, ShieldCheck, RotateCcw, Shield, Wifi } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNetworkProfile } from '../../hooks/useNetworkProfile';

interface FooterProps {
  onOpenTerms: () => void;
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerms, onReplayIntro }) => {
  const { role, loginAsAdmin, setIsAdminDashboardOpen } = useAuth();
  const { tier, effectiveType } = useNetworkProfile();

  return (
    <footer className="bg-[#040306] border-t border-white/[0.08] text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Official Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/media/brand/idez-logo.webp"
                alt="iDez Entertainment"
                width={44}
                height={44}
                loading="lazy"
                className="w-11 h-11 rounded-full object-contain ring-1 ring-champagne-400/25"
              />
              <div>
                <span className="font-luxury text-lg font-bold text-[#f8f4ee] tracking-[0.12em] block leading-none">
                  iDez
                </span>
                <span className="text-[10px] text-champagne-300/80 uppercase tracking-[0.22em] block mt-1">
                  Entertainment
                </span>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Luxury dance and entertainment company in Abuja, Nigeria. Creating unforgettable
              visual spectacles through movement, costume, culture, creativity, and audience
              engagement.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:text-[#ed1b35] hover:bg-white/10 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:text-[#ed1b35] hover:bg-white/10 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="min-h-[40px] px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-[11px] font-mono text-champagne-200 inline-flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Replay Intro</span>
                </button>
              )}
            </div>
          </div>

          {/* Signature Productions */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold text-[#f8f4ee] tracking-[0.18em] uppercase">
              Signature Shows
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#signature-shows" className="hover:text-champagne-200 transition-colors">
                  Grand Entourage for Couples Entrance
                </a>
              </li>
              <li>
                <a href="#signature-shows" className="hover:text-champagne-200 transition-colors">
                  Mamma Mia Storyline Dance
                </a>
              </li>
              <li>
                <a href="#signature-shows" className="hover:text-champagne-200 transition-colors">
                  Wedding Afterparty Performance
                </a>
              </li>
              <li>
                <a href="#signature-shows" className="hover:text-champagne-200 transition-colors">
                  Aerial Hoop Performance
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-champagne-200 transition-colors">
                  Corporate Productions (From ₦1.5M)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-champagne-200 transition-colors">
                  Private Dance Training (From ₦50k/hr)
                </a>
              </li>
            </ul>
          </div>

          {/* Official Terms Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-champagne-300">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <h4 className="text-xs font-mono font-semibold text-[#f8f4ee] tracking-[0.18em] uppercase">
                Official Terms
              </h4>
            </div>
            <div className="space-y-2 text-xs text-zinc-400 bg-white/[0.03] p-3.5 rounded-xl border border-white/[0.06]">
              <p>
                <strong className="text-zinc-200">Deposit:</strong> 70% non-refundable deposit
                required.
              </p>
              <p>
                <strong className="text-zinc-200">Balance:</strong> Payable before event date.
              </p>
              <p>
                <strong className="text-zinc-200">Outside Abuja:</strong> Travel & logistics billed
                separately.
              </p>
              <p>
                <strong className="text-zinc-200">Within 7 Days:</strong> 20–50% rush fee applies.
              </p>
              <button
                type="button"
                onClick={onOpenTerms}
                className="text-champagne-300 hover:underline font-medium block pt-1"
              >
                Read full terms &rarr;
              </button>
            </div>
          </div>

          {/* Studio Contact & Staff Access */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold text-[#f8f4ee] tracking-[0.18em] uppercase">
              Studio & Bookings
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#ed1b35] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Abuja, Federal Capital Territory, Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#ed1b35] shrink-0" aria-hidden="true" />
                <span>Book directly online for instant slot confirmation</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#ed1b35] shrink-0" aria-hidden="true" />
                <span>bookings@idez-entertainment.com</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={() => {
                  if (role !== 'admin') loginAsAdmin();
                  setIsAdminDashboardOpen(true);
                }}
                className="min-h-[38px] px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs text-zinc-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Shield className="w-3.5 h-3.5 text-champagne-300" aria-hidden="true" />
                <span>Studio Admin Console</span>
              </button>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                <Wifi className="w-3 h-3 text-champagne-400" aria-hidden="true" />
                {tier === 'low'
                  ? `Lite Mode (${effectiveType.toUpperCase()} optimized)`
                  : tier === 'medium'
                  ? `Balanced Mode (${effectiveType.toUpperCase()})`
                  : `HD Cinema Mode (${effectiveType.toUpperCase()})`}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>&copy; {new Date().getFullYear()} iDez Entertainment. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-zinc-200 transition-colors"
            >
              Terms & Policy
            </button>
            <span>&middot;</span>
            <span>Abuja, Nigeria</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
