import React, { useState } from 'react';
import { useBooking } from '../../contexts/BookingContext';
import {
  CORPORATE_SERVICES,
  WEDDING_SERVICES,
  PERFORMERS_SERVICES,
  DANCE_TRAINING_SERVICES,
  CREATIVE_DIRECTION_OPTIONS,
} from '../../data/rateCards';
import { Check, ArrowRight, Sparkles, Users, Award, Music, Compass } from 'lucide-react';
import { ResponsiveImage } from '../common/ResponsiveImage';

export const ServicesSection: React.FC = () => {
  const { openWizardWithService } = useBooking();
  const [selectedPerformerTier, setSelectedPerformerTier] = useState<string>('perf-mamma-mia');
  const [selectedTrainingTier, setSelectedTrainingTier] = useState<string>('train-package-4');

  const currentPerformer =
    PERFORMERS_SERVICES.find((p) => p.id === selectedPerformerTier) || PERFORMERS_SERVICES[0];
  const currentTraining =
    DANCE_TRAINING_SERVICES.find((t) => t.id === selectedTrainingTier) || DANCE_TRAINING_SERVICES[0];

  return (
    <section
      id="services"
      className="cv-auto py-20 sm:py-24 lg:py-32 bg-[#09070d] relative border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.24em] text-champagne-300">
            <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
            <span>Official Rate Cards · Nigerian Naira (₦)</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#f8f4ee] tracking-tight">
            Transparent Rates,{' '}
            <span className="italic font-normal gold-text-gradient">Zero Guesswork</span>
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Every rate below comes straight from our official Wedding, Corporate, Events, and Dance
            Training rate cards. Prices are starting rates and may vary based on scope.
          </p>
        </div>

        {/* Luxury Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 1. Signature Wedding Package + Entourage & Afterparty (8 cols) */}
          <div className="lg:col-span-8 velvet-card p-6 sm:p-9 flex flex-col justify-between relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a080f] via-[#0e0b14]/92 to-[#0a080f]/60 z-10 pointer-events-none" />
            <ResponsiveImage
              src="/media/stills/entourage-queen.jpg"
              alt="Signature Wedding Dance Experience"
              sizes="(max-width: 1024px) 50vw, 400px"
              className="absolute right-0 top-0 w-1/2 h-full object-cover object-top opacity-35 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
            />

            <div className="relative z-20 space-y-5 max-w-xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#ed1b35]/15 border border-[#ed1b35]/35 text-rose-200 text-[10px] font-mono uppercase tracking-[0.18em]">
                Wedding Dance Services
              </span>

              <div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#f8f4ee] leading-tight">
                  Signature Wedding Dance Experience Package
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
                  Couples&rsquo; entrance & dance, bridal train, bespoke dance performance, and
                  event-day coordination — all curated as one seamless wedding showcase.
                </p>
              </div>

              {/* All Wedding Line Items from Official PDF + Requested Shows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {WEDDING_SERVICES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openWizardWithService(item.id, 'wedding')}
                    className="p-3 rounded-xl bg-black/45 hover:bg-white/[0.08] border border-white/10 hover:border-champagne-400/40 text-left transition-all flex items-center justify-between gap-2"
                  >
                    <span className="text-xs text-zinc-200 font-medium leading-snug">
                      {item.title}
                    </span>
                    <span className="font-mono text-xs font-semibold text-champagne-200 shrink-0">
                      {item.priceFormatted}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative z-20 pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-zinc-300">
                Signature Package from{' '}
                <strong className="font-mono text-base text-champagne-200">₦1,500,000</strong>
                <span className="text-zinc-400 ml-2">&middot; 70% deposit: ₦1,050,000</span>
              </div>
              <button
                onClick={() => openWizardWithService('wed-signature-package', 'wedding')}
                className="btn-shimmer px-6 py-3 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] text-white font-semibold text-xs uppercase tracking-[0.14em] shadow-lg shadow-[#ed1b35]/30 flex items-center justify-center gap-2 shrink-0"
              >
                <span>Book Wedding Package</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 2. Corporate Event Experiences (4 cols) */}
          <div className="lg:col-span-4 velvet-card p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-champagne-400/10 border border-champagne-400/30 flex items-center justify-center text-champagne-300">
                <Award className="w-5 h-5" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.18em] block">
                  Corporate Rate Card
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#f8f4ee] mt-1">
                  Corporate Event Experiences
                </h3>
                <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                  Gala dinners, product launches, brand activations, award ceremonies, and staff
                  wellness retreats.
                </p>
              </div>

              <div className="space-y-2 pt-1">
                {CORPORATE_SERVICES.map((corp) => (
                  <button
                    key={corp.id}
                    type="button"
                    onClick={() => openWizardWithService(corp.id, 'corporate')}
                    className="w-full p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] hover:border-champagne-400/35 text-left transition-all flex items-center justify-between gap-2"
                  >
                    <span className="text-xs text-zinc-200 font-medium">{corp.title}</span>
                    <span className="font-mono text-xs font-semibold text-champagne-200 shrink-0">
                      {corp.priceFormatted}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-white/[0.08]">
              <button
                onClick={() => openWizardWithService('corp-perf-exp', 'corporate')}
                className="w-full py-2.5 rounded-full bg-white/[0.06] hover:bg-[#ed1b35] text-white text-xs font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>Book Corporate Experience</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3. Performers, Mamma Mia & Aerial Artistry (4 cols) */}
          <div className="lg:col-span-4 velvet-card p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#ed1b35]/15 border border-[#ed1b35]/35 flex items-center justify-center text-[#ff6679]">
                <Users className="w-5 h-5" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.18em] block">
                  Events & Specialty Shows
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#f8f4ee] mt-1">
                  Performers, Mamma Mia & Aerial
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5">
                  Tap any performance tier to select and book directly.
                </p>
              </div>

              <div className="space-y-1.5 pt-1 max-h-64 overflow-y-auto pr-1">
                {PERFORMERS_SERVICES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPerformerTier(p.id)}
                    className={`w-full p-2.5 rounded-xl text-left border text-xs transition-all flex items-center justify-between gap-2 ${
                      selectedPerformerTier === p.id
                        ? 'bg-[#ed1b35]/15 border-[#ed1b35]/70 text-white font-semibold'
                        : 'bg-white/[0.02] border-white/[0.06] text-zinc-300 hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="truncate">{p.title}</span>
                    <span className="font-mono text-champagne-200 font-semibold shrink-0">
                      {p.priceFormatted}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-white/[0.08]">
              <button
                onClick={() => openWizardWithService(currentPerformer.id, 'performers')}
                className="w-full py-2.5 rounded-full bg-white/[0.06] hover:bg-[#ed1b35] text-white text-xs font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>Book Selected Act</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 4. Dance Training Studio Sessions (4 cols) */}
          <div className="lg:col-span-4 velvet-card p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
                <Music className="w-5 h-5" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.18em] block">
                  Studio Coaching
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#f8f4ee] mt-1">
                  Dance Training Packages
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5">
                  Private 1-hour coaching, multi-session wedding prep, or group rehearsals.
                </p>
              </div>

              <div className="space-y-2 pt-1">
                {DANCE_TRAINING_SERVICES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTrainingTier(t.id)}
                    className={`w-full p-2.5 rounded-xl text-left border text-xs transition-all flex items-center justify-between gap-2 ${
                      selectedTrainingTier === t.id
                        ? 'bg-emerald-500/15 border-emerald-400/50 text-white font-semibold'
                        : 'bg-white/[0.02] border-white/[0.06] text-zinc-300 hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{t.title}</span>
                    <span className="font-mono text-emerald-300 font-semibold shrink-0">
                      {t.priceFormatted}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-white/[0.08]">
              <button
                onClick={() => openWizardWithService(currentTraining.id, 'training')}
                className="w-full py-2.5 rounded-full bg-white/[0.06] hover:bg-emerald-600 text-white text-xs font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>Book Training Slot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 5. Creative Direction Add-Ons (4 cols) */}
          <div className="lg:col-span-4 velvet-card p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-champagne-400/10 border border-champagne-400/30 flex items-center justify-center text-champagne-300">
                <Compass className="w-5 h-5" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.18em] block">
                  Group Performances
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#f8f4ee] mt-1">
                  Creative Direction
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5">
                  Final fee on dance performances combines performer fee + creative direction.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                {CREATIVE_DIRECTION_OPTIONS.filter((cd) => cd.id !== 'none').map((cd) => (
                  <div
                    key={cd.id}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-white">
                      <span>{cd.title}</span>
                      <span className="font-mono text-champagne-200">{cd.priceFormatted}</span>
                    </div>
                    <div className="space-y-1">
                      {cd.deliverables.slice(0, 3).map((d, i) => (
                        <div key={i} className="text-[11px] text-zinc-400 flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-champagne-400 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-white/[0.08]">
              <button
                onClick={() => openWizardWithService('perf-mamma-mia', 'performers')}
                className="w-full py-2.5 rounded-full bg-white/[0.06] hover:bg-[#ed1b35] text-white text-xs font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>Configure in Wizard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
