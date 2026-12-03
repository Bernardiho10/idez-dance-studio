import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface StageCanvas3DProps {
  className?: string;
}

function createSoftGlowSprite(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 248, 224, 0.95)');
    grad.addColorStop(0.35, 'rgba(212, 175, 55, 0.45)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Ambient Three.js WebGL Stage Atmosphere
 * Renders warm champagne-gold ballroom spotlight dust motes and a delicate
 * suspended sculptural golden aerial ring that gently responds to pointer parallax.
 */
export const StageCanvas3D: React.FC<StageCanvas3DProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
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
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 14;

    // Subtle ballroom stage lighting
    const ambient = new THREE.AmbientLight(0xf8f0dc, 0.5);
    scene.add(ambient);

    const goldSpot = new THREE.PointLight(0xf3d98b, 4.5, 40);
    goldSpot.position.set(8, 6, 8);
    scene.add(goldSpot);

    const crimsonSpot = new THREE.PointLight(0xed1b35, 3.8, 35);
    crimsonSpot.position.set(-9, -4, 6);
    scene.add(crimsonSpot);

    // Delicate sculptural aerial Lyra hoop floating softly in background depth
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(4.2, 0.6, -3.5);
    scene.add(sculptureGroup);

    const hoopMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0x3b2a08,
      metalness: 0.9,
      roughness: 0.22,
      transparent: true,
      opacity: 0.34,
    });

    const accentHoopMat = new THREE.MeshStandardMaterial({
      color: 0xed1b35,
      emissive: 0x45060e,
      metalness: 0.8,
      roughness: 0.3,
      transparent: true,
      opacity: 0.22,
    });

    const primaryHoop = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.022, 24, 140), hoopMat);
    const secondaryHoop = new THREE.Mesh(new THREE.TorusGeometry(4.1, 0.012, 16, 120), accentHoopMat);
    secondaryHoop.rotation.x = Math.PI * 0.32;
    secondaryHoop.rotation.y = Math.PI * 0.18;

    sculptureGroup.add(primaryHoop, secondaryHoop);

    // Warm drifting ballroom dust motes
    const moteCount = 420;
    const positions = new Float32Array(moteCount * 3);
    const colors = new Float32Array(moteCount * 3);
    const baseY = new Float32Array(moteCount);
    const phaseOffsets = new Float32Array(moteCount);

    const gold = new THREE.Color('#f3d98b');
    const warmGold = new THREE.Color('#d4af37');
    const crimson = new THREE.Color('#ed1b35');
    const ivory = new THREE.Color('#fdfaf3');

    for (let i = 0; i < moteCount; i++) {
      const x = (Math.random() - 0.5) * 28;
      const y = (Math.random() - 0.5) * 18;
      const z = (Math.random() - 0.5) * 12 - 2;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      baseY[i] = y;
      phaseOffsets[i] = Math.random() * Math.PI * 2;

      const c = i % 9 === 0 ? crimson : i % 4 === 0 ? ivory : i % 2 === 0 ? gold : warmGold;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    moteGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const spriteTex = createSoftGlowSprite();
    const moteMat = new THREE.PointsMaterial({
      size: 0.18,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = clock.getElapsedTime();
      currentX += (targetX - currentX) * 0.03;
      currentY += (targetY - currentY) * 0.03;

      // Gentle floating & parallax
      sculptureGroup.rotation.y = t * 0.14 + currentX * 0.35;
      sculptureGroup.rotation.x = Math.sin(t * 0.25) * 0.16 + currentY * 0.2;
      primaryHoop.rotation.z = t * 0.12;
      secondaryHoop.rotation.z = -t * 0.16;

      // Drift motes upward gracefully
      const posAttr = moteGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < moteCount; i++) {
        const yDrift = ((baseY[i] + t * 0.18 + 9) % 18) - 9;
        arr[i * 3 + 1] = yDrift;
        arr[i * 3] += Math.sin(t * 0.4 + phaseOffsets[i]) * 0.002;
      }
      posAttr.needsUpdate = true;

      motes.rotation.y = currentX * 0.08;
      motes.rotation.x = currentY * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      moteGeo.dispose();
      moteMat.dispose();
      spriteTex.dispose();
      primaryHoop.geometry.dispose();
      secondaryHoop.geometry.dispose();
      hoopMat.dispose();
      accentHoopMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
};
