import React, { useState, useRef, useEffect } from 'react';
import { VIDEO_SHOWCASE_ITEMS } from '../../data/rateCards';
import { VideoShowcaseItem } from '../../types';
import { useBooking } from '../../contexts/BookingContext';
import { useNetworkProfile } from '../../hooks/useNetworkProfile';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { Play, X, Calendar, Clock, CheckCircle2, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const VideoShowcase: React.FC = () => {
  const { openWizardWithService } = useBooking();
  const { canAutoplayVideo } = useNetworkProfile();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeVideo, setActiveVideo] = useState<VideoShowcaseItem | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const filteredVideos =
    selectedCategory === 'all'
      ? VIDEO_SHOWCASE_ITEMS
      : VIDEO_SHOWCASE_ITEMS.filter((v) => v.category === selectedCategory);

  const supportsHoverPreview =
    canAutoplayVideo &&
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover)').matches;

  // Seek to chapter & enable Escape close for cinema modal
  useEffect(() => {
    if (!activeVideo) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);

    const vid = modalVideoRef.current;
    const handleLoaded = () => {
      if (!vid) return;
      try {
        if (
          activeVideo.startAtSeconds &&
          vid.duration &&
          vid.duration > activeVideo.startAtSeconds
        ) {
          vid.currentTime = activeVideo.startAtSeconds;
        }
      } catch {
        // ignore seek error
      }
      vid.play().catch(() => {});
    };

    if (vid) {
      if (vid.readyState >= 1) handleLoaded();
      else vid.addEventListener('loadedmetadata', handleLoaded, { once: true });
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      vid?.removeEventListener('loadedmetadata', handleLoaded);
    };
  }, [activeVideo]);

  return (
    <section
      id="videos"
      className="cv-auto py-20 sm:py-24 lg:py-32 bg-[#09070d] relative border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-champagne-300">
            <Film className="w-3.5 h-3.5 text-[#ed1b35]" aria-hidden="true" />
            <span>Live Performance Reels</span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#f8f4ee] tracking-tight">
            See Our Stage Presence{' '}
            <span className="italic font-normal gold-text-gradient">in Full Motion</span>
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Real footage from our weddings and celebrations. Tap any reel to watch in full sound —
            videos only stream when you play them so your data stays light.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 sm:mt-10">
          {[
            { id: 'all', label: 'All Reels' },
            { id: 'entourage', label: 'Grand Entourage' },
            { id: 'mamma_mia', label: 'Mamma Mia Story' },
            { id: 'aerial', label: 'Aerial Performance' },
            { id: 'afterparty', label: 'Wedding Afterparty' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={selectedCategory === cat.id}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#ed1b35] text-white shadow-lg shadow-[#ed1b35]/25'
                  : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09] hover:text-white border border-white/[0.08]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Vertical 9:13 Cinema Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 sm:mt-12">
          {filteredVideos.map((item) => {
            const showHoverPreview = supportsHoverPreview && hoveredId === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => supportsHoverPreview && setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="velvet-card flex flex-col justify-between group"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  aria-label={`Watch ${item.title} (${item.duration})`}
                  className="relative aspect-[9/13] w-full overflow-hidden bg-black text-left block"
                >
                  <ResponsiveImage
                    src={item.thumbnail}
                    alt={item.title}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      showHoverPreview ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                    }`}
                  />

                  {showHoverPreview && (
                    <video
                      src={item.videoUrl}
                      width={640}
                      height={1138}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/25 pointer-events-none" />

                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[10px] font-mono flex items-center gap-1 border border-white/10">
                    <Clock className="w-3 h-3 text-champagne-300" aria-hidden="true" />
                    <span>{item.duration}</span>
                  </div>

                  <div className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#ed1b35]/90 group-hover:bg-[#ed1b35] text-white flex items-center justify-center shadow-[0_0_28px_rgba(237,27,53,0.55)] group-hover:scale-110 transition-all">
                    <Play className="w-5 h-5 fill-white ml-0.5" aria-hidden="true" />
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-champagne-300 block">
                      {item.subtitle}
                    </span>
                    <h3 className="font-editorial text-xl font-semibold text-white leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    {item.highlights.map((h, i) => (
                      <div key={i} className="text-[11px] text-zinc-300 flex items-start gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-champagne-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center gap-2 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(item)}
                      className="flex-1 min-h-[40px] rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-white border border-white/10 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Play className="w-3 h-3 fill-current" aria-hidden="true" /> Watch
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openWizardWithService(item.linkedServiceId, item.linkedServiceCategory)
                      }
                      className="flex-1 min-h-[40px] rounded-full bg-[#ed1b35] hover:bg-[#f42b44] text-xs font-semibold text-white shadow-md shadow-[#ed1b35]/25 transition-colors flex items-center justify-center gap-1"
                    >
                      <Calendar className="w-3 h-3" aria-hidden="true" /> Book
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cinema Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/92 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl velvet-card border border-champagne-400/25 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="px-5 py-4 bg-white/[0.03] border-b border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="/media/brand/idez-logo.webp"
                    alt="iDez"
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-editorial text-xl font-semibold text-white leading-tight truncate">
                      {activeVideo.title}
                    </h3>
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-champagne-300 block truncate">
                      {activeVideo.subtitle}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                  aria-label="Close video player"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center max-h-[65dvh]">
                <video
                  ref={modalVideoRef}
                  src={activeVideo.videoUrl}
                  width={640}
                  height={1138}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="max-h-[65dvh] w-auto mx-auto object-contain"
                >
                  Your browser does not support video playback.
                </video>
              </div>

              <div className="p-4 sm:p-5 bg-[#0e0b12] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10">
                <p className="text-xs text-zinc-300 max-w-md leading-relaxed">
                  {activeVideo.description}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const { linkedServiceId, linkedServiceCategory } = activeVideo;
                    setActiveVideo(null);
                    openWizardWithService(linkedServiceId, linkedServiceCategory);
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] hover:from-[#f42b44] hover:to-[#d31630] text-white text-xs font-semibold uppercase tracking-[0.14em] shadow-lg shadow-[#ed1b35]/35 flex items-center justify-center gap-2 shrink-0"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book This Experience</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
