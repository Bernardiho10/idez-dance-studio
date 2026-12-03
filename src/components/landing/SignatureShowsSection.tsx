import React, { useState, useEffect } from 'react';
import { SIGNATURE_PRODUCTIONS } from '../../data/rateCards';
import { useBooking } from '../../contexts/BookingContext';
import { AdaptiveVideo } from '../common/AdaptiveVideo';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { Play, Calendar, Check, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SignatureShowsSection: React.FC = () => {
  const { openWizardWithService } = useBooking();
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedStillUrl, setSelectedStillUrl] = useState<string | null>(null);

  const activeShow = SIGNATURE_PRODUCTIONS[activeIdx];

  useEffect(() => {
    setSelectedStillUrl(null);
  }, [activeIdx]);

  return (
    <section
      id="signature-shows"
      className="cv-auto py-20 sm:py-24 lg:py-32 bg-[#060508] relative overflow-hidden"
    >
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.08) 0%, rgba(237,27,53,0.06) 50%, transparent 75%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-champagne-300">
              <Sparkles className="w-3.5 h-3.5 text-champagne-400" aria-hidden="true" />
              <span>Signature Productions</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[54px] font-semibold text-[#f8f4ee] leading-[1.06]">
              Four Experiences That{' '}
              <span className="italic font-normal gold-text-gradient">Stop the Room</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
            Watch real footage and moments from our most requested wedding and celebration
            performances. Pick any production below to inspect the storyline and book it directly.
          </p>
        </div>

        {/* 4 Production Selector Tabs (Accessible tablist + comfortable mobile tap targets) */}
        <div
          role="tablist"
          aria-label="Signature dance productions"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8 sm:mb-10"
        >
          {SIGNATURE_PRODUCTIONS.map((show, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={show.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 min-h-[76px] ${
                  active
                    ? 'bg-gradient-to-br from-[#1b1420] to-[#0e0b12] border-champagne-400/60 shadow-[0_12px_32px_-12px_rgba(212,175,55,0.26)]'
                    : 'bg-white/[0.02] border-white/[0.08] hover:bg-white/[0.05] hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`font-mono text-[11px] tracking-widest ${
                      active ? 'text-champagne-300 font-bold' : 'text-zinc-500'
                    }`}
                  >
                    ACT {show.indexLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-px transition-all ${
                      active ? 'bg-[#ed1b35] w-10' : 'bg-white/15 w-6'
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
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="velvet-card p-5 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Cinema Portrait Viewer */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[9/13] max-w-[350px] mx-auto rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                  {!selectedStillUrl ? (
                    <AdaptiveVideo
                      src={activeShow.videoUrl}
                      poster={activeShow.posterImage}
                      alt={activeShow.title}
                      startAtSeconds={activeShow.videoStartSeconds || 0}
                      sizes="(max-width: 640px) 88vw, 350px"
                    />
                  ) : (
                    <ResponsiveImage
                      src={selectedStillUrl}
                      alt={activeShow.title}
                      sizes="(max-width: 640px) 88vw, 350px"
                      className="w-full h-full object-cover"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-champagne-400/25 text-[10px] font-mono uppercase tracking-[0.16em] text-champagne-200">
                      ACT {activeShow.indexLabel}
                    </span>
                  </div>

                  {selectedStillUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => setSelectedStillUrl(null)}
                        className="absolute top-3.5 right-3.5 z-20 min-h-[38px] px-3.5 rounded-full bg-[#ed1b35] text-white text-[11px] font-semibold inline-flex items-center gap-1.5 shadow-md"
                      >
                        <Play className="w-3 h-3 fill-white" aria-hidden="true" /> Live Video
                      </button>
                      <div className="absolute bottom-4 left-4 right-4 z-10 p-3 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-xs text-zinc-200">
                        {activeShow.stills.find((s) => s.url === selectedStillUrl)?.caption}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Right Storyline, Stills & Booking */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-300 block">
                    Signature Production {activeShow.indexLabel} / 04
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#f8f4ee] leading-tight">
                    {activeShow.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{activeShow.description}</p>
                </div>

                <div className="space-y-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-400 block">
                    What Guests Experience
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeShow.storylinePoints.map((pt, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-200"
                      >
                        <Check className="w-4 h-4 text-champagne-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="leading-relaxed">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Captured Stills Filmstrip (Lightweight WebP) */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-400">
                      Captured Stills
                    </span>
                    <span className="text-[11px] text-zinc-500">Tap any still to view</span>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {activeShow.stills.map((still) => {
                      const isCurrentStill = selectedStillUrl === still.url;
                      return (
                        <button
                          key={still.url}
                          type="button"
                          onClick={() => setSelectedStillUrl(isCurrentStill ? null : still.url)}
                          aria-label={`View still: ${still.caption}`}
                          aria-pressed={isCurrentStill}
                          className={`group relative aspect-[4/5] rounded-xl overflow-hidden border transition-all ${
                            isCurrentStill
                              ? 'border-champagne-400 ring-2 ring-champagne-400/40'
                              : 'border-white/10 hover:border-champagne-400/50'
                          }`}
                        >
                          <ResponsiveImage
                            src={still.url}
                            alt={still.caption}
                            sizes="150px"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400 block">
                      Official Rate Reference
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-champagne-200 mt-0.5">
                      {activeShow.officialRateNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openWizardWithService(activeShow.linkedServiceId, activeShow.linkedCategory)
                    }
                    className="btn-shimmer min-h-[48px] px-6 py-3 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] hover:from-[#f42b44] hover:to-[#d31630] text-white text-xs font-semibold uppercase tracking-[0.14em] shadow-lg shadow-[#ed1b35]/30 flex items-center justify-center gap-2 shrink-0"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Book This Production</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
