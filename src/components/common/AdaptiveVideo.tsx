import React, { useEffect, useRef, useState } from 'react';
import { useNetworkProfile } from '../../hooks/useNetworkProfile';
import { ResponsiveImage } from './ResponsiveImage';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface AdaptiveVideoProps {
  src: string;
  poster: string;
  alt: string;
  startAtSeconds?: number;
  priorityPoster?: boolean;
  sizes?: string;
  className?: string;
  /** Allow ambient muted autoplay on fast 4G/5G networks when visible in viewport */
  autoplayOnFastNetwork?: boolean;
  /** Optional external mute state if parent renders custom audio toggle */
  muted?: boolean;
  onToggleMute?: () => void;
  showBuiltInControls?: boolean;
}

/**
 * 2G–5G Network-Aware & Viewport-Aware Video Player
 * - On 2G / slow-2G / 3G / Data-Saver / Reduced Motion: renders ONLY the lightweight
 *   responsive WebP poster (~25-60 KB) with 0 bytes of video downloaded until user taps Play.
 * - On 4G / 5G: uses IntersectionObserver to stream & play muted only while visible in viewport,
 *   pausing automatically when scrolled offscreen to protect battery and bandwidth.
 */
export const AdaptiveVideo: React.FC<AdaptiveVideoProps> = ({
  src,
  poster,
  alt,
  startAtSeconds = 0,
  priorityPoster = false,
  sizes = '(max-width: 640px) 92vw, 390px',
  className = 'w-full h-full object-cover',
  autoplayOnFastNetwork = true,
  muted: controlledMuted,
  onToggleMute,
  showBuiltInControls = true,
}) => {
  const { canAutoplayVideo, tier } = useNetworkProfile();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(priorityPoster);
  const [userRequestedPlay, setUserRequestedPlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [internalMuted, setInternalMuted] = useState(true);

  const isMuted = controlledMuted !== undefined ? controlledMuted : internalMuted;
  const shouldMountVideo = userRequestedPlay || (autoplayOnFastNetwork && canAutoplayVideo && inView);

  // Reset user playback request when src changes
  useEffect(() => {
    setUserRequestedPlay(false);
    setIsPlaying(false);
  }, [src, startAtSeconds]);

  // Viewport visibility observer (pauses video when scrolled offscreen)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);

        const vid = videoRef.current;
        if (vid) {
          if (entry.isIntersecting && (userRequestedPlay || (autoplayOnFastNetwork && canAutoplayVideo))) {
            vid.play().catch(() => {});
          } else if (!entry.isIntersecting && !vid.paused) {
            vid.pause();
          }
        }
      },
      { rootMargin: '120px 0px', threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [autoplayOnFastNetwork, canAutoplayVideo, userRequestedPlay]);

  // Seek to chapter timestamp & start playback when video mounts
  useEffect(() => {
    if (!shouldMountVideo) return;
    const vid = videoRef.current;
    if (!vid) return;

    const startPlayback = () => {
      try {
        if (startAtSeconds > 0 && vid.duration && vid.duration > startAtSeconds) {
          vid.currentTime = startAtSeconds;
        }
      } catch {
        // ignore seek error
      }
      vid.play().catch(() => {});
    };

    if (vid.readyState >= 1) {
      startPlayback();
    } else {
      vid.addEventListener('loadedmetadata', startPlayback, { once: true });
    }
    return () => vid.removeEventListener('loadedmetadata', startPlayback);
  }, [shouldMountVideo, src, startAtSeconds]);

  const handleManualPlay = () => {
    setUserRequestedPlay(true);
    if (controlledMuted === undefined) {
      setInternalMuted(false);
    }
  };

  const handleTogglePlayPause = () => {
    const vid = videoRef.current;
    if (!vid) {
      handleManualPlay();
      return;
    }
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const handleMuteToggle = () => {
    if (onToggleMute) {
      onToggleMute();
    } else {
      setInternalMuted((m) => !m);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full bg-black overflow-hidden">
      {/* Always render crisp lightweight WebP poster first for instant LCP */}
      <ResponsiveImage
        src={poster}
        alt={alt}
        priority={priorityPoster}
        sizes={sizes}
        className={`${className} transition-opacity duration-500 ${
          isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Video only mounts when network allows autoplay in-view OR user explicitly taps Play */}
      {shouldMountVideo && (
        <video
          ref={videoRef}
          src={src}
          width={640}
          height={1138}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload={userRequestedPlay ? 'auto' : 'metadata'}
          onPlaying={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className={`absolute inset-0 ${className}`}
        />
      )}

      {/* Low/Medium network tap-to-play overlay so 2G/3G users load in <2s & choose when to stream */}
      {!shouldMountVideo && (
        <button
          type="button"
          onClick={handleManualPlay}
          aria-label={`Play video: ${alt}`}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-black/25 hover:bg-black/35 transition-colors group"
        >
          <span className="w-16 h-16 rounded-full bg-[#ed1b35]/92 group-hover:bg-[#ed1b35] text-white flex items-center justify-center shadow-[0_0_32px_rgba(237,27,53,0.55)] group-hover:scale-105 transition-transform">
            <Play className="w-6 h-6 fill-white ml-0.5" aria-hidden="true" />
          </span>
          <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-mono text-champagne-200">
            {tier === 'low' ? 'Tap to stream video (Lite Mode)' : 'Tap to play reel'}
          </span>
        </button>
      )}

      {/* Built-in accessible Play/Pause + Mute controls once active (WCAG 1.4.2) */}
      {shouldMountVideo && showBuiltInControls && (
        <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleTogglePlayPause}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="w-10 h-10 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white hover:border-champagne-300 flex items-center justify-center transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-white ml-0.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleMuteToggle}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="w-10 h-10 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white hover:border-champagne-300 flex items-center justify-center transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-champagne-300" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
};
