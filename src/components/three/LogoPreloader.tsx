import React, { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNetworkProfile } from '../../hooks/useNetworkProfile';

const PreloaderCanvas3D = lazy(() => import('./PreloaderCanvas3D'));

interface LogoPreloaderProps {
  onComplete: () => void;
}

/**
 * Adaptive Logo Preloader:
 * - Instant pure-CSS/SVG champagne-gold orbit & specular logo sweep on 2G/3G/mobile (0 KB WebGL).
 * - Dynamically layers full 1,200-particle Three.js WebGL stardust on fast 4G/5G screens.
 */
export const LogoPreloader: React.FC<LogoPreloaderProps> = ({ onComplete }) => {
  const { tier, canRunWebGL, prefersReducedMotion } = useNetworkProfile();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'ignite' | 'curtain' | 'done'>('loading');
  const phaseRef = useRef<'loading' | 'ignite' | 'curtain' | 'done'>('loading');
  const progressRef = useRef(0);

  const triggerExit = () => {
    if (phaseRef.current === 'curtain' || phaseRef.current === 'done') return;
    phaseRef.current = 'curtain';
    setPhase('curtain');
    window.setTimeout(() => {
      phaseRef.current = 'done';
      setPhase('done');
      onComplete();
    }, prefersReducedMotion ? 220 : 680);
  };

  useEffect(() => {
    // Ultra-snappy intro on 2G/3G or reduced-motion so users reach content fast
    const duration = prefersReducedMotion ? 650 : tier === 'low' ? 1050 : tier === 'medium' ? 1500 : 2150;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const raw = Math.min(elapsed / duration, 1);
      const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      progressRef.current = eased;
      setProgress(Math.round(eased * 100));

      if (eased >= 0.72 && phaseRef.current === 'loading') {
        phaseRef.current = 'ignite';
        setPhase('ignite');
      }

      if (raw < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(triggerExit, tier === 'low' || prefersReducedMotion ? 120 : 320);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tier, prefersReducedMotion]);

  if (phase === 'done') return null;

  const ringCircumference = 2 * Math.PI * 94;
  const strokeDashoffset = ringCircumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
        role="status"
        aria-label="Loading iDez Entertainment"
      >
        {/* Split Obsidian Velvet Curtains */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: phase === 'curtain' ? '-100%' : 0 }}
          transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#060508] border-b border-champagne-400/25 z-0"
        />
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: phase === 'curtain' ? '100%' : 0 }}
          transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060508] border-t border-champagne-400/25 z-0"
        />

        {/* Lazy Three.js Stage — ONLY downloaded on fast 4G/5G desktop/tablet */}
        {canRunWebGL && (
          <motion.div
            animate={{ opacity: phase === 'curtain' ? 0 : 1 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 z-10 pointer-events-none"
          >
            <Suspense fallback={null}>
              <PreloaderCanvas3D progressRef={progressRef} phaseRef={phaseRef} />
            </Suspense>
          </motion.div>
        )}

        {/* Lightweight GPU Radial Glow (works on 2G through 5G) */}
        <motion.div
          animate={{
            opacity: phase === 'curtain' ? 0 : phase === 'ignite' ? 0.95 : 0.5,
            scale: phase === 'ignite' ? 1.3 : 0.92,
          }}
          transition={{ duration: 0.5 }}
          className="absolute w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-full blur-3xl z-10 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(237,27,53,0.34) 0%, rgba(212,175,55,0.18) 45%, transparent 72%)',
          }}
        />

        {/* Centerpiece Authentic iDez Logo Medallion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.84 }}
          animate={{
            opacity: phase === 'curtain' ? 0 : 1,
            scale: phase === 'curtain' ? 1.14 : phase === 'ignite' ? 1.04 : 1,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex flex-col items-center px-6"
        >
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
            {/* Dual CSS decorative orbit rings (zero WebGL needed on mobile/2G!) */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full border border-champagne-400/20 animate-spin"
              style={{ animationDuration: '12s' }}
            />

            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="idezPreloaderGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fdfaf3" />
                  <stop offset="45%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#ed1b35" />
                </linearGradient>
              </defs>
              <circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="rgba(212, 175, 55, 0.16)"
                strokeWidth="1.4"
              />
              <circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="url(#idezPreloaderGold)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 70ms linear' }}
              />
            </svg>

            {phase === 'ignite' && !prefersReducedMotion && (
              <motion.div
                initial={{ scale: 0.88, opacity: 0.9 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute inset-4 rounded-full border border-champagne-300/70"
              />
            )}

            {/* Official 9.4 KB WebP Logo with Specular Sheen */}
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow-[0_0_55px_rgba(237,27,53,0.45)] ring-1 ring-champagne-300/30">
              <img
                src="/media/brand/idez-logo.webp"
                alt="iDez Entertainment"
                width={160}
                height={160}
                decoding="sync"
                className="w-full h-full object-contain scale-[1.01]"
              />
              {!prefersReducedMotion && (
                <motion.div
                  initial={{ x: '-140%' }}
                  animate={{ x: '180%' }}
                  transition={{ duration: 1.15, delay: 0.35, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12 pointer-events-none"
                />
              )}
            </div>
          </div>

          <div className="mt-7 text-center space-y-2">
            <p className="font-luxury text-sm sm:text-base tracking-[0.32em] text-[#f8f4ee] uppercase">
              iDez Entertainment
            </p>
            <p className="text-[11px] tracking-[0.2em] text-champagne-300/80 uppercase font-light">
              Luxury Dance &nbsp;&middot;&nbsp; Choreography &nbsp;&middot;&nbsp; Abuja
            </p>
            <div className="pt-1.5 flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-gradient-to-r from-transparent to-champagne-400/50" />
              <span className="font-mono text-xs text-champagne-200 tracking-widest w-10 text-center">
                {String(progress).padStart(2, '0')}%
              </span>
              <span className="w-8 h-px bg-gradient-to-l from-transparent to-champagne-400/50" />
            </div>
          </div>
        </motion.div>

        {phase !== 'curtain' && (
          <button
            type="button"
            onClick={triggerExit}
            className="absolute bottom-6 right-6 z-30 min-h-[44px] px-4 rounded-full text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-300 hover:text-champagne-200 transition-colors border border-white/15 hover:border-champagne-400/40 bg-black/50 backdrop-blur-md"
          >
            Skip
          </button>
        )}
      </div>
    </AnimatePresence>
  );
};
