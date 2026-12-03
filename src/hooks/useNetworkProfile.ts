import { useState, useEffect } from 'react';

export type NetworkTier = 'low' | 'medium' | 'high';

interface NetworkInformationLike extends EventTarget {
  effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
  saveData?: boolean;
  downlink?: number;
}

export interface NetworkProfile {
  tier: NetworkTier;
  effectiveType: string;
  saveData: boolean;
  prefersReducedMotion: boolean;
  canAutoplayVideo: boolean;
  canRunWebGL: boolean;
  useSmallImages: boolean;
}

function readNetworkProfile(): NetworkProfile {
  if (typeof window === 'undefined') {
    return {
      tier: 'high',
      effectiveType: '4g',
      saveData: false,
      prefersReducedMotion: false,
      canAutoplayVideo: true,
      canRunWebGL: true,
      useSmallImages: false,
    };
  }

  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
    mozConnection?: NetworkInformationLike;
    webkitConnection?: NetworkInformationLike;
    deviceMemory?: number;
  };

  const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
  const effectiveType = conn?.effectiveType || '4g';
  const saveData = Boolean(conn?.saveData);
  const downlink = typeof conn?.downlink === 'number' ? conn.downlink : 10;
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen = window.innerWidth < 768;

  let tier: NetworkTier = 'high';
  if (saveData || effectiveType === 'slow-2g' || effectiveType === '2g' || downlink < 0.7) {
    tier = 'low';
  } else if (effectiveType === '3g' || downlink < 2.2) {
    tier = 'medium';
  }

  return {
    tier,
    effectiveType,
    saveData,
    prefersReducedMotion,
    canAutoplayVideo: tier === 'high' && !prefersReducedMotion,
    canRunWebGL: tier === 'high' && !prefersReducedMotion && !lowMemory && !isSmallScreen,
    useSmallImages: tier === 'low' || (tier === 'medium' && isSmallScreen),
  };
}

/**
 * Adaptive 2G–5G network & device capability hook.
 * Gracefully degrades WebGL and video autoplay on 2G/3G/Data-Saver
 * while delivering full cinema + 3D brilliance on 4G/5G/Wi-Fi.
 */
export function useNetworkProfile(): NetworkProfile {
  const [profile, setProfile] = useState<NetworkProfile>(() => readNetworkProfile());

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: NetworkInformationLike;
      mozConnection?: NetworkInformationLike;
      webkitConnection?: NetworkInformationLike;
    };
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => setProfile(readNetworkProfile());

    conn?.addEventListener?.('change', update);
    motionQuery.addEventListener?.('change', update);
    window.addEventListener('resize', update, { passive: true });

    return () => {
      conn?.removeEventListener?.('change', update);
      motionQuery.removeEventListener?.('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return profile;
}
