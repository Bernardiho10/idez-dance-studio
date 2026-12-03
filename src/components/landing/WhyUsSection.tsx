import React from 'react';
import { useBooking } from '../../contexts/BookingContext';
import { CheckCircle2, Shield, HeartHandshake, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { ResponsiveImage } from '../common/ResponsiveImage';

export const WhyUsSection: React.FC = () => {
  const { openWizardWithService } = useBooking();

  return (
    <section className="cv-auto py-20 sm:py-24 lg:py-32 bg-[#09070d] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.24em] text-champagne-300">
            <HeartHandshake className="w-3.5 h-3.5 text-champagne-400" />
            <span>Our Commitment</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#f8f4ee] tracking-tight">
            Simple, Honest &{' '}
            <span className="italic font-normal gold-text-gradient">Built Around Your Day</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base">
            We treat your wedding, gala, or brand launch with care from first rehearsal to final
            bow.
          </p>
        </div>

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="velvet-card p-6 space-y-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#ed1b35]/15 border border-[#ed1b35]/30 flex items-center justify-center text-[#ff6679]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#f8f4ee]">
              70% Date Lock
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Your 70% non-refundable deposit locks your date on our calendar. Balance is payable
              before your event date.
            </p>
          </div>

          <div className="velvet-card p-6 space-y-3.5">
            <div className="w-10 h-10 rounded-xl bg-champagne-400/15 border border-champagne-400/30 flex items-center justify-center text-champagne-300">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#f8f4ee]">Clear Rates</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Starting rates are published upfront. Custom costumes, specialty props, or rush
              delivery within 7 days are communicated clearly before you pay.
            </p>
          </div>

          <div className="velvet-card p-6 space-y-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#f8f4ee]">
              No Experience Needed
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              For Couple&rsquo;s First Dance, Bridal Trains, and Private Coaching, our instructors
              guide you patiently step by step until it feels natural.
            </p>
          </div>

          <div className="velvet-card p-6 space-y-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-champagne-200">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#f8f4ee]">
              Abuja & Beyond
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Based in Abuja and ready to travel for destination celebrations. Out-of-Abuja travel,
              hotel, and logistics are quoted transparently.
            </p>
          </div>
        </div>

        {/* Closing Editorial CTA */}
        <div className="mt-14 velvet-card p-8 sm:p-11 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <ResponsiveImage
            src="/media/stills/ballroom-drapery.jpg"
            alt="Ballroom chandeliers"
            sizes="100vw"
            className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
          />
          <div className="relative z-10 space-y-2 text-center md:text-left">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-champagne-300 block">
              Book Ahead of Time
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#f8f4ee]">
              Ready to Reserve Your Date?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl">
              Check open slots on our calendar, choose your package, and lock your date online with
              Paystack.
            </p>
          </div>

          <button
            onClick={() => openWizardWithService()}
            className="relative z-10 btn-shimmer px-8 py-4 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] hover:from-[#f42b44] hover:to-[#d31630] text-white font-semibold text-xs uppercase tracking-[0.14em] shadow-xl shadow-[#ed1b35]/35 shrink-0 flex items-center gap-2"
          >
            <span>Open Booking Calendar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
