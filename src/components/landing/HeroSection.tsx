import React, { useState, Suspense, lazy } from 'react';
import { useBooking } from '../../contexts/BookingContext';
import { useNetworkProfile } from '../../hooks/useNetworkProfile';
import { AdaptiveVideo } from '../common/AdaptiveVideo';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { Calendar, Play, ArrowRight, ChevronRight, ShieldCheck, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ServiceCategory } from '../../types';

const StageCanvas3D = lazy(() =>
  import('../three/StageCanvas3D').then((m) => ({ default: m.StageCanvas3D }))
);

interface HeroSectionProps {
  onWatchReelClick: () => void;
}

interface HeroReel {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  videoUrl: string;
  poster: string;
  startAt: number;
  rateNote: string;
  serviceId: string;
  category: ServiceCategory;
}

const HERO_REELS: HeroReel[] = [
  {
    id: 'entourage',
    label: '01 · Grand Entourage',
    title: 'Grand Entourage & Royal Entrance',
    subtitle: 'Traditional splendour, live troupe choreography, and cultural elegance.',
    videoUrl: '/media/videos/grand-entourage.mp4',
    poster: '/media/stills/entourage-queen.jpg',
    startAt: 2,
    rateNote: 'From ₦500,000',
    serviceId: 'wed-grand-entourage',
    category: 'wedding',
  },
  {
    id: 'mamma-mia',
    label: '02 · Mamma Mia Story',
    title: 'Mamma Mia Themed Production',
    subtitle: 'Followable storyline choreography with sparkling costumes & crowd engagement.',
    videoUrl: '/media/videos/mamma-mia-story.mp4',
    poster: '/media/stills/mamma-mia-ensemble.jpg',
    startAt: 28,
    rateNote: 'From ₦500,000',
    serviceId: 'perf-mamma-mia',
    category: 'performers',
  },
  {
    id: 'aerial-afterparty',
    label: '03 · Aerial & Afterparty',
    title: 'Aerial Artistry & Afterparty Show',
    subtitle: 'Suspended Lyra hoop elegance followed by black-tie ballroom takeover.',
    videoUrl: '/media/videos/afterparty-aerial.mp4',
    poster: '/media/stills/aerial-spotlight.jpg',
    startAt: 22,
    rateNote: 'From ₦400,000',
    serviceId: 'perf-aerial',
    category: 'performers',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onWatchReelClick }) => {
  const { openWizardWithService } = useBooking();
  const { canRunWebGL } = useNetworkProfile();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeReel = HERO_REELS[activeIndex];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-12 lg:pt-14 lg:pb-24 bg-[#060508]">
      {/* Architectural Grid & Lazy-Loaded 3D Three.js Stage (0 KB on 2G/3G/small mobile) */}
      <div className="absolute inset-0 bg-luxury-grid pointer-events-none" />
      {canRunWebGL && (
        <Suspense fallback={null}>
          <StageCanvas3D className="absolute inset-0 z-0 opacity-90" />
        </Suspense>
      )}

      {/* Lightweight GPU Radial Ballroom Glow */}
      <div
        className="absolute -top-24 left-1/3 w-[680px] h-[420px] rounded-full blur-[140px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(237,27,53,0.16) 0%, rgba(212,175,55,0.08) 50%, transparent 75%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-champagne-300/90">
              <span className="w-7 h-px bg-champagne-400/60 hidden sm:inline-block" />
              <span>Premium Dance &middot; Creative Direction &middot; Abuja</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[66px] font-semibold text-[#f8f4ee] tracking-tight leading-[1.05]">
              Unforgettable visual{' '}
              <span className="italic font-normal gold-text-gradient">spectacles</span>
              <span className="block mt-1">
                crafted for your biggest{' '}
                <span className="italic text-[#ff7083]">moments.</span>
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              At iDez Entertainment, we do not simply provide performers — we create memorable
              celebrations through movement, costume, culture, and audience engagement. From grand
              wedding entourages and Mamma Mia storyline shows to aerial artistry and afterparty
              takeovers.
            </p>

            {/* Primary CTA Pair (WCAG 48px mobile height) */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => openWizardWithService()}
                className="btn-shimmer min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] hover:from-[#f42b44] hover:to-[#d31630] text-white font-semibold text-xs uppercase tracking-[0.14em] shadow-[0_14px_34px_-8px_rgba(237,27,53,0.45)] transition-all flex items-center justify-center gap-2.5"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book Your Date</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onWatchReelClick}
                className="min-h-[48px] px-6 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.09] text-[#f8f4ee] font-medium text-xs tracking-wide border border-champagne-400/25 hover:border-champagne-400/50 transition-all flex items-center justify-center gap-2.5"
              >
                <Play className="w-3.5 h-3.5 fill-champagne-300 text-champagne-300" aria-hidden="true" />
                <span>Watch Performance Reels</span>
              </button>
            </div>

            {/* Honest Rate Highlights */}
            <div className="pt-5 border-t border-white/[0.08] grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400 block">
                  Wedding Dance
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#f8f4ee] font-mono mt-0.5 block">
                  From ₦300k
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400 block">
                  Corporate Shows
                </span>
                <span className="text-sm sm:text-base font-semibold text-champagne-200 font-mono mt-0.5 block">
                  From ₦1.5M
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400 block">
                  Private Coaching
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#f8f4ee] font-mono mt-0.5 block">
                  ₦50k / hr
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[11px] text-zinc-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-champagne-400 shrink-0" aria-hidden="true" />
                70% non-refundable deposit locks your date
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ed1b35] shrink-0" aria-hidden="true" />
                Abuja based &middot; Travels nationwide
              </span>
            </div>
          </div>

          {/* Right Live Vertical Cinema Showcase Deck (5 cols) */}
          <div className="lg:col-span-5">
            <div className="velvet-card p-2.5 max-w-[370px] mx-auto lg:ml-auto">
              {/* 9:13 Portrait Adaptive Video Frame */}
              <div className="relative aspect-[9/13] rounded-[18px] overflow-hidden bg-black">
                <AdaptiveVideo
                  src={activeReel.videoUrl}
                  poster={activeReel.poster}
                  alt={activeReel.title}
                  startAtSeconds={activeReel.startAt}
                  priorityPoster={activeIndex === 0}
                  sizes="(max-width: 640px) 90vw, 370px"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/35 pointer-events-none" />

                {/* Top Label inside Video Frame */}
                <div className="absolute top-3.5 left-3.5 pointer-events-none z-10">
                  <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-champagne-400/25 text-[10px] font-mono uppercase tracking-[0.14em] text-champagne-200">
                    {activeReel.label}
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 z-10 space-y-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReel.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-1"
                    >
                      <h2 className="font-editorial text-2xl font-semibold text-white leading-tight">
                        {activeReel.title}
                      </h2>
                      <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                        {activeReel.subtitle}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center justify-between pt-2.5 border-t border-white/15">
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 block">
                        Official Rate
                      </span>
                      <span className="text-sm font-bold font-mono text-champagne-200">
                        {activeReel.rateNote}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openWizardWithService(activeReel.serviceId, activeReel.category)
                      }
                      className="min-h-[38px] px-4 rounded-full bg-white/14 hover:bg-[#ed1b35] backdrop-blur-md border border-white/15 hover:border-[#ed1b35] text-white text-[11px] font-semibold transition-all inline-flex items-center gap-1"
                    >
                      <span>Book This</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 3-Reel Thumb Selector Strip (Lightweight WebP thumbs) */}
              <div className="grid grid-cols-3 gap-2 pt-2.5" role="tablist" aria-label="Featured performance reels">
                {HERO_REELS.map((reel, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative rounded-xl overflow-hidden text-left transition-all border min-h-[48px] ${
                        isSelected
                          ? 'border-champagne-400/75 ring-1 ring-champagne-400/40'
                          : 'border-white/[0.06] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[16/10] relative bg-black">
                        <ResponsiveImage
                          src={reel.poster}
                          alt={reel.title}
                          sizes="120px"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                        <span className="absolute bottom-1 left-2 right-1 text-[9px] font-mono font-semibold text-white truncate">
                          {reel.label.split(' · ')[1]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
