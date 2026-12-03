import React, { useState, useRef, useEffect } from 'react';
import { SIGNATURE_PRODUCTIONS } from '../../data/rateCards';
import { useBooking } from '../../contexts/BookingContext';
import {
  Play,
  Volume2,
  VolumeX,
  Calendar,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SignatureShowsSection: React.FC = () => {
  const { openWizardWithService } = useBooking();
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedStillUrl, setSelectedStillUrl] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeShow = SIGNATURE_PRODUCTIONS[activeIdx];

  useEffect(() => {
    setSelectedStillUrl(null);
    setShowVideo(true);
  }, [activeIdx]);

  useEffect(() => {
    if (!showVideo) return;
    const vid = videoRef.current;
    if (!vid) return;
    const jumpAndPlay = () => {
      try {
        const startSec = activeShow.videoStartSeconds || 0;
        if (startSec > 0 && vid.duration && vid.duration > startSec) {
          vid.currentTime = startSec;
        }
      } catch {
        // ignore seek error
      }
      vid.play().catch(() => {});
    };
    if (vid.readyState >= 1) {
      jumpAndPlay();
    } else {
      vid.addEventListener('loadedmetadata', jumpAndPlay, { once: true });
    }
    return () => vid.removeEventListener('loadedmetadata', jumpAndPlay);
  }, [activeShow.id, activeShow.videoStartSeconds, showVideo]);

  return (
    <section
      id="signature-shows"
      className="py-24 lg:py-32 bg-[#060508] relative overflow-hidden"
    >
      {/* Subtle Ambient Gold/Crimson Glow */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[540px] h-[540px] rounded-full blur-[160px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.09) 0%, rgba(237,27,53,0.07) 50%, transparent 75%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.24em] text-champagne-300">
              <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
              <span>Signature Productions</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#f8f4ee] leading-[1.06]">
              Four Experiences That{' '}
              <span className="italic font-normal gold-text-gradient">Stop the Room</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
            Watch real footage and moments from our most requested wedding and celebration
            performances. Pick any production below to inspect the storyline and book it directly.
          </p>
        </div>

        {/* 4 Production Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {SIGNATURE_PRODUCTIONS.map((show, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={show.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 ${
                  active
                    ? 'bg-gradient-to-br from-[#1b1420] to-[#0e0b12] border-champagne-400/55 shadow-[0_12px_32px_-12px_rgba(212,175,55,0.28)]'
                    : 'bg-white/[0.02] border-white/[0.07] hover:bg-white/[0.05] hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-[11px] tracking-widest ${
                      active ? 'text-champagne-300 font-bold' : 'text-zinc-500'
                    }`}
                  >
                    ACT {show.indexLabel}
                  </span>
                  <span
                    className={`w-6 h-px transition-all ${
                      active ? 'bg-[#ed1b35] w-10' : 'bg-white/15'
                    }`}
                  />
                </div>
                <h3
                  className={`font-luxury text-sm font-semibold leading-snug ${
                    active ? 'text-[#f8f4ee]' : 'text-zinc-300'
                  }`}
                >
                  {show.shortTitle}
                </h3>
                <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1">{show.tagline}</p>
              </button>
            );
          })}
        </div>

        {/* Active Production Editorial Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeShow.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="velvet-card p-5 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Cinema Portrait Viewer (5 cols) */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[9/14] sm:aspect-[9/13] max-w-[360px] mx-auto rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                  {showVideo && !selectedStillUrl ? (
                    <video
                      key={`${activeShow.id}-vid`}
                      ref={videoRef}
                      src={activeShow.videoUrl}
                      poster={activeShow.posterImage}
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={selectedStillUrl || activeShow.posterImage}
                      alt={activeShow.title}
                      className="w-full h-full object-cover"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                  {/* Media Mode Toggle Controls */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-champagne-400/25 text-[10px] font-mono uppercase tracking-[0.18em] text-champagne-200">
                      ACT {activeShow.indexLabel} &middot; LIVE FOOTAGE
                    </span>

                    <div className="flex items-center gap-1.5">
                      {selectedStillUrl && (
                        <button
                          onClick={() => {
                            setSelectedStillUrl(null);
                            setShowVideo(true);
                          }}
                          className="px-2.5 py-1 rounded-full bg-[#ed1b35] text-white text-[10px] font-semibold flex items-center gap-1 shadow-md"
                        >
                          <Play className="w-3 h-3 fill-white" /> Live Video
                        </button>
                      )}
                      {showVideo && !selectedStillUrl && (
                        <button
                          onClick={() => setIsMuted(!isMuted)}
                          className="p-2 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white hover:border-champagne-300 transition-colors"
                          title={isMuted ? 'Unmute audio' : 'Mute audio'}
                        >
                          {isMuted ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5 text-champagne-300" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Caption when viewing a still */}
                  {selectedStillUrl && (
                    <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 text-xs text-zinc-200">
                      {activeShow.stills.find((s) => s.url === selectedStillUrl)?.caption}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Storyline, Stills Filmstrip & Booking Details (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-champagne-300 block">
                    Signature Production {activeShow.indexLabel} / 04
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#f8f4ee] leading-tight">
                    {activeShow.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{activeShow.description}</p>
                </div>

                {/* Storyline & Experience Highlights */}
                <div className="space-y-2.5 pt-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400 block">
                    What Guests Experience
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeShow.storylinePoints.map((pt, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-200"
                      >
                        <Check className="w-4 h-4 text-champagne-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real Captured Stills Filmstrip */}
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400">
                      Captured Stills from Performance
                    </span>
                    <span className="text-[11px] text-zinc-500">Tap any still to inspect</span>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {activeShow.stills.map((still) => {
                      const isCurrentStill = selectedStillUrl === still.url;
                      return (
                        <button
                          key={still.url}
                          type="button"
                          onClick={() => setSelectedStillUrl(isCurrentStill ? null : still.url)}
                          className={`group relative aspect-[4/5] rounded-xl overflow-hidden border transition-all ${
                            isCurrentStill
                              ? 'border-champagne-400 ring-2 ring-champagne-400/40 scale-[1.02]'
                              : 'border-white/10 hover:border-champagne-400/50'
                          }`}
                        >
                          <img
                            src={still.url}
                            alt={still.caption}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Official Rate Strip & Direct Book CTA */}
                <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-400 block">
                      Official Rate Reference
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-champagne-200 mt-0.5">
                      {activeShow.officialRateNote}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      openWizardWithService(activeShow.linkedServiceId, activeShow.linkedCategory)
                    }
                    className="btn-shimmer px-6 py-3.5 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] hover:from-[#f42b44] hover:to-[#d31630] text-white text-xs font-semibold uppercase tracking-[0.14em] shadow-lg shadow-[#ed1b35]/30 flex items-center justify-center gap-2 shrink-0"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book This Production</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
