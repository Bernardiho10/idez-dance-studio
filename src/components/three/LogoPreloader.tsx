import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

interface LogoPreloaderProps {
  onComplete: () => void;
}

function createBokehTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 250, 235, 1)');
    grad.addColorStop(0.28, 'rgba(243, 217, 139, 0.85)');
    grad.addColorStop(0.65, 'rgba(212, 175, 55, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const LogoPreloader: React.FC<LogoPreloaderProps> = ({ onComplete }) => {
  const mountRef = useRef<HTMLDivElement>(null);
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
    }, 820);
  };

  // Choreographed progress timeline (~2.7s total)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 900 : 2550;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const raw = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-in-out
      const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      const pct = Math.round(eased * 100);
      progressRef.current = eased;
      setProgress(pct);

      if (eased >= 0.72 && phaseRef.current === 'loading') {
        phaseRef.current = 'ignite';
        setPhase('ignite');
      }

      if (raw < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(triggerExit, reducedMotion ? 150 : 380);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Three.js WebGL golden particle vortex + aerial orbital rings
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 11.5;

    // Warm theatrical stage lighting
    const ambient = new THREE.AmbientLight(0xf8f0dc, 0.7);
    scene.add(ambient);

    const goldLight = new THREE.PointLight(0xf3d98b, 5, 35);
    goldLight.position.set(5, 4, 8);
    scene.add(goldLight);

    const crimsonLight = new THREE.PointLight(0xed1b35, 6, 35);
    crimsonLight.position.set(-5, -3, 7);
    scene.add(crimsonLight);

    // Three interlaced aerial-inspired orbital rings around the focal logo
    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0x5c420c,
      metalness: 0.92,
      roughness: 0.18,
      transparent: true,
      opacity: 0.85,
    });

    const crimsonRingMat = new THREE.MeshStandardMaterial({
      color: 0xed1b35,
      emissive: 0x5e0814,
      metalness: 0.78,
      roughness: 0.24,
      transparent: true,
      opacity: 0.72,
    });

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.018, 24, 140), goldRingMat);
    const midRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.012, 24, 120), crimsonRingMat);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.009, 16, 120), goldRingMat.clone());
    (innerRing.material as THREE.MeshStandardMaterial).opacity = 0.42;

    outerRing.rotation.x = Math.PI * 0.36;
    midRing.rotation.y = Math.PI * 0.42;
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.y = Math.PI * 0.25;

    ringGroup.add(outerRing, midRing, innerRing);

    // 1,500 converging champagne-gold & iDez-crimson stardust particles
    const count = 1500;
    const positions = new Float32Array(count * 3);
    const initialAngles = new Float32Array(count);
    const initialRadii = new Float32Array(count);
    const initialZ = new Float32Array(count);
    const speeds = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#f3d98b'),
      new THREE.Color('#d4af37'),
      new THREE.Color('#fff5dc'),
      new THREE.Color('#ed1b35'),
      new THREE.Color('#fb4d64'),
    ];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.4 + Math.pow(Math.random(), 0.65) * 11.5;
      const z = (Math.random() - 0.5) * 10;

      initialAngles[i] = angle;
      initialRadii[i] = radius;
      initialZ[i] = z;
      speeds[i] = 0.6 + Math.random() * 1.4;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = z;

      const c = palette[i % 5 === 0 ? 3 : i % 7 === 0 ? 4 : i % 3];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const bokehTex = createBokehTexture();
    const particlesMat = new THREE.PointsMaterial({
      size: 0.19,
      map: bokehTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const p = progressRef.current;

      // Spiraling convergence then radiant stardust expansion on ignition
      const posAttr = particlesGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const isBurst = phaseRef.current === 'ignite' || phaseRef.current === 'curtain';
      const convergeFactor = isBurst ? Math.max(0.28, 1.38 - (1 - p) * 2.2) : 1.05 - p * 0.74;

      for (let i = 0; i < count; i++) {
        const theta = initialAngles[i] + t * 0.55 * speeds[i] + p * 2.4;
        const r = initialRadii[i] * convergeFactor;
        arr[i * 3] = Math.cos(theta) * r;
        arr[i * 3 + 1] = Math.sin(theta) * r;
        arr[i * 3 + 2] = initialZ[i] * (1 - p * 0.5) + Math.sin(t * 1.3 + i) * 0.15;
      }
      posAttr.needsUpdate = true;

      // Smooth orbital choreography of the 3D rings
      outerRing.rotation.z = t * 0.75;
      outerRing.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.7) * 0.18;
      midRing.rotation.z = -t * 0.95;
      midRing.rotation.y = Math.PI * 0.4 + Math.cos(t * 0.6) * 0.22;
      innerRing.rotation.z = t * 0.45;
      innerRing.rotation.y = -t * 0.35;

      const ringScale = isBurst ? 1.15 + (p - 0.7) * 0.9 : 0.72 + p * 0.38;
      ringGroup.scale.setScalar(ringScale);

      // Gentle camera dolly in
      camera.position.z = 11.5 - p * 2.2;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      particlesGeo.dispose();
      particlesMat.dispose();
      bokehTex.dispose();
      outerRing.geometry.dispose();
      midRing.geometry.dispose();
      innerRing.geometry.dispose();
      goldRingMat.dispose();
      crimsonRingMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (phase === 'done') return null;

  const ringCircumference = 2 * Math.PI * 94;
  const strokeDashoffset = ringCircumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
        aria-label="Loading iDez Entertainment"
      >
        {/* Theatrical Split Velvet Curtains */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: phase === 'curtain' ? '-100%' : 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#060508] border-b border-champagne-400/25 z-0"
        />
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: phase === 'curtain' ? '100%' : 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060508] border-t border-champagne-400/25 z-0"
        />

        {/* Three.js WebGL Stage */}
        <motion.div
          ref={mountRef}
          animate={{ opacity: phase === 'curtain' ? 0 : 1 }}
          transition={{ duration: 0.55 }}
          className="absolute inset-0 z-10 pointer-events-none"
        />

        {/* Ambient Radial Spotlight Behind Logo */}
        <motion.div
          animate={{
            opacity: phase === 'curtain' ? 0 : phase === 'ignite' ? 0.95 : 0.45,
            scale: phase === 'ignite' ? 1.35 : 0.9,
          }}
          transition={{ duration: 0.6 }}
          className="absolute w-[340px] h-[340px] rounded-full bg-gradient-radial from-[#ed1b35]/35 via-[#d4af37]/15 to-transparent blur-3xl z-10 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(237,27,53,0.34) 0%, rgba(212,175,55,0.16) 45%, transparent 72%)',
          }}
        />

        {/* Centerpiece Authentic iDez Logo Medallion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.78 }}
          animate={{
            opacity: phase === 'curtain' ? 0 : 1,
            scale: phase === 'curtain' ? 1.18 : phase === 'ignite' ? 1.05 : 1,
          }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex flex-col items-center"
        >
          {/* SVG Precision Orbital Progress Ring + Logo */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="idezPreloaderGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fdfaf3" />
                  <stop offset="45%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#ed1b35" />
                </linearGradient>
              </defs>
              {/* Faint track */}
              <circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="rgba(212, 175, 55, 0.16)"
                strokeWidth="1.2"
              />
              {/* Animated golden progress arc */}
              <circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="url(#idezPreloaderGold)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 80ms linear' }}
              />
            </svg>

            {/* Expanding Ignition Halo */}
            {phase === 'ignite' && (
              <motion.div
                initial={{ scale: 0.85, opacity: 0.9 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="absolute inset-4 rounded-full border border-champagne-300/70"
              />
            )}

            {/* Official iDez Logo with Liquid-Gold Specular Sweep */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden shadow-[0_0_60px_rgba(237,27,53,0.45)] ring-1 ring-champagne-300/30">
              <img
                src="/media/brand/idez-logo.png"
                alt="iDez Entertainment"
                className="w-full h-full object-contain scale-[1.01]"
              />
              {/* Specular light sweep */}
              <motion.div
                initial={{ x: '-140%' }}
                animate={{ x: '180%' }}
                transition={{ duration: 1.4, delay: 0.55, ease: 'easeInOut' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12 pointer-events-none"
              />
            </div>
          </div>

          {/* Editorial Title & Counter */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 text-center space-y-2.5"
          >
            <p className="font-luxury text-sm sm:text-base tracking-[0.34em] text-[#f8f4ee] uppercase">
              iDez Entertainment
            </p>
            <p className="text-[11px] tracking-[0.22em] text-champagne-300/80 uppercase font-light">
              Luxury Dance &nbsp;&middot;&nbsp; Choreography &nbsp;&middot;&nbsp; Abuja
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <span className="w-10 h-px bg-gradient-to-r from-transparent to-champagne-400/50" />
              <span className="font-mono text-xs text-champagne-200 tracking-widest w-10 text-center">
                {String(progress).padStart(2, '0')}%
              </span>
              <span className="w-10 h-px bg-gradient-to-l from-transparent to-champagne-400/50" />
            </div>
          </motion.div>
        </motion.div>

        {/* Subtle Skip Button */}
        {phase !== 'curtain' && (
          <button
            onClick={triggerExit}
            className="absolute bottom-7 right-7 z-30 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-champagne-200 transition-colors px-3 py-1.5 rounded-full border border-white/10 hover:border-champagne-400/30 bg-black/40 backdrop-blur-md"
          >
            Skip Intro
          </button>
        )}
      </div>
    </AnimatePresence>
  );
};
