import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PreloaderCanvas3DProps {
  progressRef: React.MutableRefObject<number>;
  phaseRef: React.MutableRefObject<'loading' | 'ignite' | 'curtain' | 'done'>;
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

/**
 * Lazy-loaded Three.js WebGL stardust & golden orbital rings for the Logo Preloader.
 * Only fetched on fast 4G/5G devices so 2G/3G mobile users pay 0 KB for WebGL.
 */
const PreloaderCanvas3D: React.FC<PreloaderCanvas3DProps> = ({ progressRef, phaseRef }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 11.5;

    const ambient = new THREE.AmbientLight(0xf8f0dc, 0.7);
    scene.add(ambient);

    const goldLight = new THREE.PointLight(0xf3d98b, 5, 35);
    goldLight.position.set(5, 4, 8);
    scene.add(goldLight);

    const crimsonLight = new THREE.PointLight(0xed1b35, 6, 35);
    crimsonLight.position.set(-5, -3, 7);
    scene.add(crimsonLight);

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

    const innerRingMat = goldRingMat.clone();
    innerRingMat.opacity = 0.42;

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.018, 24, 140), goldRingMat);
    const midRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.012, 24, 120), crimsonRingMat);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.009, 16, 120), innerRingMat);

    outerRing.rotation.x = Math.PI * 0.36;
    midRing.rotation.y = Math.PI * 0.42;
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.y = Math.PI * 0.25;
    ringGroup.add(outerRing, midRing, innerRing);

    const count = 1200;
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
      const radius = 2.4 + Math.pow(Math.random(), 0.65) * 11;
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
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    scene.add(new THREE.Points(particlesGeo, particlesMat));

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
      const isBurst = phaseRef.current === 'ignite' || phaseRef.current === 'curtain';
      const convergeFactor = isBurst ? Math.max(0.28, 1.38 - (1 - p) * 2.2) : 1.05 - p * 0.74;

      const posAttr = particlesGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const theta = initialAngles[i] + t * 0.55 * speeds[i] + p * 2.4;
        const r = initialRadii[i] * convergeFactor;
        arr[i * 3] = Math.cos(theta) * r;
        arr[i * 3 + 1] = Math.sin(theta) * r;
        arr[i * 3 + 2] = initialZ[i] * (1 - p * 0.5) + Math.sin(t * 1.3 + i) * 0.15;
      }
      posAttr.needsUpdate = true;

      outerRing.rotation.z = t * 0.75;
      outerRing.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.7) * 0.18;
      midRing.rotation.z = -t * 0.95;
      midRing.rotation.y = Math.PI * 0.4 + Math.cos(t * 0.6) * 0.22;
      innerRing.rotation.z = t * 0.45;
      innerRing.rotation.y = -t * 0.35;

      ringGroup.scale.setScalar(isBurst ? 1.15 + (p - 0.7) * 0.9 : 0.72 + p * 0.38);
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
      innerRingMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [phaseRef, progressRef]);

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />;
};

export default PreloaderCanvas3D;
