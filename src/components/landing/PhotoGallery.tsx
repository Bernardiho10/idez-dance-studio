import React, { useState, useEffect } from 'react';
import { PHOTO_GALLERY_ITEMS } from '../../data/rateCards';
import { PhotoGalleryItem } from '../../types';
import { useBooking } from '../../contexts/BookingContext';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { Maximize2, X, Calendar, Camera, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const PhotoGallery: React.FC = () => {
  const { openWizardWithService } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePhoto, setActivePhoto] = useState<PhotoGalleryItem | null>(null);

  const filteredPhotos =
    selectedCategory === 'all'
      ? PHOTO_GALLERY_ITEMS
      : PHOTO_GALLERY_ITEMS.filter((p) => p.category === selectedCategory);

  const categoryLabels: Record<string, string> = {
    entourage: 'Grand Entourage',
    mamma_mia: 'Mamma Mia Story',
    aerial: 'Aerial Performance',
    afterparty: 'Afterparty',
    ballroom: 'Ballroom',
  };

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  return (
    <section
      id="gallery"
      className="cv-auto py-20 sm:py-24 lg:py-32 bg-[#060508] relative border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-champagne-300">
              <Camera className="w-3.5 h-3.5 text-champagne-400" aria-hidden="true" />
              <span>Captured Live Moments</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#f8f4ee] tracking-tight leading-tight">
              Stills Straight From{' '}
              <span className="italic font-normal gold-text-gradient">Our Live Shows</span>
            </h2>

            <p className="text-zinc-400 text-sm max-w-xl leading-relaxed">
              Every photograph below is captured directly from real iDez performances — optimized in
              lightweight WebP so it opens smoothly even on slow mobile networks.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Stills' },
              { id: 'entourage', label: 'Grand Entourage' },
              { id: 'mamma_mia', label: 'Mamma Mia' },
              { id: 'aerial', label: 'Aerial' },
              { id: 'afterparty', label: 'Afterparty' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedCategory(f.id)}
                aria-pressed={selectedCategory === f.id}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === f.id
                    ? 'bg-[#ed1b35] text-white shadow-md shadow-[#ed1b35]/25'
                    : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/[0.08]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filteredPhotos.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActivePhoto(item)}
              aria-label={`Inspect photo: ${item.title}`}
              className="break-inside-avoid w-full text-left velvet-card relative cursor-pointer group block"
            >
              <div
                className={`relative overflow-hidden bg-black ${
                  item.featured ? 'aspect-[4/5]' : 'aspect-[4/4]'
                }`}
              >
                <ResponsiveImage
                  src={item.imageUrl}
                  alt={item.title}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity border border-white/15">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-champagne-300 block">
                    {categoryLabels[item.category] || item.category}
                  </span>
                  <h4 className="font-editorial text-xl font-semibold text-white leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <span>
            Custom costumes, themed wardrobe, and specialty props are quoted clearly to match your
            celebration.
          </span>
          <button
            type="button"
            onClick={() => openWizardWithService()}
            className="min-h-[40px] text-champagne-200 hover:text-white font-semibold uppercase tracking-wider font-mono inline-flex items-center gap-1 shrink-0"
          >
            <span>Book Your Date</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/92 backdrop-blur-xl"
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full velvet-card border border-champagne-400/25 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full flex items-center justify-center bg-black/75 text-white hover:bg-black border border-white/15 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="relative bg-black flex items-center justify-center max-h-[66dvh]">
                <ResponsiveImage
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  sizes="(max-width: 768px) 95vw, 768px"
                  className="max-h-[66dvh] w-auto object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 bg-[#0e0b12] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-champagne-300">
                    {categoryLabels[activePhoto.category] || activePhoto.category}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-white mt-0.5">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1">{activePhoto.caption}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const { linkedServiceId, linkedServiceCategory } = activePhoto;
                    setActivePhoto(null);
                    openWizardWithService(linkedServiceId, linkedServiceCategory);
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-full bg-[#ed1b35] hover:bg-[#f42b44] text-white text-xs font-semibold uppercase tracking-wider shadow-lg shadow-[#ed1b35]/30 flex items-center justify-center gap-2 shrink-0"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" /> Book This Style
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
