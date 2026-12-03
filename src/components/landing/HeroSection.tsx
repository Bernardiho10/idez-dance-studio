import React, { useState, useRef, useEffect } from 'react';
import { useBooking } from '../../contexts/BookingContext';
import { StageCanvas3D } from '../three/StageCanvas3D';
import {
  Calendar,
  Play,
  Volume2,
  VolumeX,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ServiceCategory } from '../../types';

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeReel = HERO_REELS[activeIndex];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const seekAndPlay = () => {
      try {
        if (activeReel.startAt > 0 && vid.duration && vid.duration > activeReel.startAt) {
          vid.currentTime = activeReel.startAt;
        }
      } catch {
        // ignore seek timing error
      }
      vid.play().catch(() => {});
    };
    if (vid.readyState >= 1) {
      seekAndPlay();
    } else {
      vid.addEventListener('loadedmetadata', seekAndPlay, { once: true });
    }
    return () => vid.removeEventListener('loadedmetadata', seekAndPlay);
  }, [activeReel.id, activeReel.startAt]);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-24 bg-[#060508]">
      {/* Architectural Grid & Atmospheric 3D Three.js Stage */}
      <div className="absolute inset-0 bg-luxury-grid pointer-events-none" />
      <StageCanvas3D className="absolute inset-0 z-0 opacity-90" />

      {/* Warm Ballroom Ambient Spotlights */}
      <div
        className="absolute -top-24 left-1/3 w-[720px] h-[440px] rounded-full blur-[150px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(237,27,53,0.16) 0%, rgba(212,175,55,0.08) 50%, transparent 75%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Refined Editorial Eyebrow */}
            <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-champagne-300/90">
              <span className="w-8 h-px bg-champagne-400/60 hidden sm:inline-block" />
              <span>Premium Dance &middot; Creative Direction &middot; Abuja</span>
            </div>

            {/* Grand Couture Serif Headline */}
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[68px] font-semibold text-[#f8f4ee] tracking-tight leading-[1.03]">
              Unforgettable visual{' '}
              <span className="italic font-normal gold-text-gradient">spectacles</span>
              <span className="block mt-1">
                crafted for your biggest{' '}
                <span className="italic text-[#ff7083]">moments.</span>
              </span>
            </h1>

            {/* Simple, Grounded, Honest Copy directly from iDez What We Offer */}
            <p className="text-sm sm:text-base text-zinc-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              At iDez Entertainment, we do not simply provide performers — we create memorable
              celebrations through movement, costume, culture, and audience engagement. From grand
              wedding entourages and Mamma Mia storyline shows to aerial artistry and afterparty
              takeovers.
            </p>

            {/* Primary CTA Pair */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                onClick={() => openWizardWithService()}
                className="btn-shimmer w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] hover:from-[#f42b44] hover:to-[#d31630] text-white font-semibold text-xs uppercase tracking-[0.14em] shadow-[0_14px_34px_-8px_rgba(237,27,53,0.5)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2.5"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Date</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onWatchReelClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] text-[#f8f4ee] font-medium text-xs tracking-wide border border-champagne-400/25 hover:border-champagne-400/50 transition-all flex items-center justify-center gap-2.5"
              >
                <Play className="w-3.5 h-3.5 fill-champagne-300 text-champagne-300" />
                <span>Explore Full Reels</span>
              </button>
            </div>

            {/* Honest Terms & Rate Highlights */}
            <div className="pt-5 border-t border-white/[0.08] grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400 block">
                  Wedding Dance
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#f8f4ee] font-mono mt-0.5 block">
                  From ₦300k
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400 block">
                  Corporate Shows
                </span>
                <span className="text-sm sm:text-base font-semibold text-champagne-200 font-mono mt-0.5 block">
                  From ₦1.5M
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400 block">
                  Private Coaching
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#f8f4ee] font-mono mt-0.5 block">
                  ₦50k / hr
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[11px] text-zinc-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-champagne-400" />
                70% non-refundable deposit locks your date
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ed1b35]" />
                Abuja based &middot; Travels nationwide
              </span>
            </div>
          </motion.div>

          {/* Right Live Vertical Cinema Video Deck (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="velvet-card p-2.5 max-w-[390px] mx-auto lg:ml-auto">
              {/* Live 9:16 Portrait Video Stage (Matches real video orientation!) */}
              <div className="relative aspect-[9/14] sm:aspect-[9/13] rounded-[18px] overflow-hidden bg-black">
                <video
                  key={activeReel.id}
                  ref={videoRef}
                  src={activeReel.videoUrl}
                  poster={activeReel.poster}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />

                {/* Smooth cinematic bottom & top vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/35 pointer-events-none" />

                {/* Top Bar inside Video Frame */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-champagne-400/25 text-[10px] font-mono uppercase tracking-[0.16em] text-champagne-200">
                    {activeReel.label}
                  </span>

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:border-champagne-300 transition-colors"
                    title={isMuted ? 'Unmute video' : 'Mute video'}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-champagne-300" />}
                  </button>
                </div>

                {/* Bottom Overlay Info + Quick Book */}
                <div className="absolute bottom-4 left-4 right-4 space-y-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReel.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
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
                      onClick={() => openWizardWithService(activeReel.serviceId, activeReel.category)}
                      className="px-3.5 py-2 rounded-full bg-white/12 hover:bg-[#ed1b35] backdrop-blur-md border border-white/15 hover:border-[#ed1b35] text-white text-[11px] font-semibold transition-all flex items-center gap-1"
                    >
                      <span>Book This</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 3-Reel Thumb Selector Strip */}
              <div className="grid grid-cols-3 gap-2 pt-2.5">
                {HERO_REELS.map((reel, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative rounded-xl overflow-hidden text-left transition-all border ${
                        isSelected
                          ? 'border-champagne-400/70 ring-1 ring-champagne-400/40'
                          : 'border-white/[0.06] opacity-65 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[16/10] relative bg-black">
                        <img
                          src={reel.poster}
                          alt={reel.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                        <span className="absolute bottom-1.5 left-2 right-1.5 text-[9px] font-mono font-semibold text-white truncate">
                          {reel.label.split(' · ')[1]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
