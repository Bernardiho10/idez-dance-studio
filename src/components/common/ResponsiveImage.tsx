import React from 'react';
import { useNetworkProfile } from '../../hooks/useNetworkProfile';

interface ResponsiveImageProps {
  src: string; // e.g. "/media/stills/entourage-queen.jpg"
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Serves lightweight responsive WebP images (480w mobile / 960w desktop)
 * with automatic fallback to original JPG and 2G/Data-Saver small-variant pinning.
 */
export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  className = '',
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 33vw',
  priority = false,
}) => {
  const { useSmallImages } = useNetworkProfile();
  const isLocalStill = src.startsWith('/media/stills/') && src.endsWith('.jpg');

  if (!isLocalStill) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
      />
    );
  }

  const base = src.slice(0, -4);
  const smallWebp = `${base}-sm.webp`;
  const largeWebp = `${base}.webp`;

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={useSmallImages ? smallWebp : `${smallWebp} 480w, ${largeWebp} 960w`}
        sizes={sizes}
      />
      <img
        src={useSmallImages ? smallWebp : largeWebp}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
      />
    </picture>
  );
};
