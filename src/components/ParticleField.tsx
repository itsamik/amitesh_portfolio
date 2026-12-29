import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  ringIndex: number;
  radiusOffset: number;
  speed: number;
  size: number;
  alpha: number;
  isAccent: boolean;
}

interface ParticleFieldProps {
  active: boolean;
}

/**
 * Lightweight high-DPI organic particle formation animation.
 * Particles spawn scattered across the hero canvas, gradually converge into
 * an orbital/elliptical halo behind AMITESH KUMAR. and the portrait cutout,
 * form delicate filaments when near, and gently react to cursor proximity.
 */
export function ParticleField({ active }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 44 : 108;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let startTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };
    const particles: Particle[] = [];

    const readThemeColors = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return isLight
        ? { accent: '86, 110, 34', neutral: '38, 42, 34', lineAlpha: 0.16, glowAlpha: 0.25 }
        : { accent: '183, 214, 107', neutral: '244, 241, 234', lineAlpha: 0.2, glowAlpha: 0.35 };
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, rect?.width || window.innerWidth);
      height = Math.max(1, rect?.height || window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        // Start scattered organically across viewport edges/corners
        const spreadAngle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
        const ringIndex = i % 3;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          angle: spreadAngle,
          ringIndex,
          radiusOffset: (Math.random() - 0.5) * (isMobile ? 28 : 54),
          speed: (ringIndex === 1 ? -1 : 1) * (0.00018 + Math.random() * 0.00022),
          size: ringIndex === 2 ? 1.1 + Math.random() * 0.9 : 1.4 + Math.random() * 1.4,
          alpha: 0.28 + Math.random() * 0.52,
          isAccent: i % 3 !== 0,
        });
      }
      startTime = performance.now();
    };

    resize();
    seedParticles();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= width && pointer.y <= height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      resize();
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    const drawFrame = (now: number) => {
      const colors = readThemeColors();
      const elapsed = Math.max(0, (now - startTime) / 1000);
      // Smooth convergence ramp (0 -> 1 over ~3.4 seconds)
      const convergence = active
        ? Math.min(1, 1 - Math.pow(1 - Math.min(elapsed / 3.4, 1), 3))
        : 0.15;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * (isMobile ? 0.58 : 0.56);
      const baseRx = isMobile ? Math.min(width * 0.43, 195) : Math.min(width * 0.34, 410);
      const baseRy = isMobile ? Math.min(height * 0.24, 185) : Math.min(height * 0.3, 245);
      const maxLinkDist = isMobile ? 74 : 108;

      // Update particle positions
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += prefersReduced ? 0 : p.speed * 16.6;

        const ringScale = p.ringIndex === 0 ? 0.62 : p.ringIndex === 1 ? 1.0 : 1.32;
        const breathe = prefersReduced ? 0 : Math.sin(elapsed * 0.8 + i * 0.7) * 8;
        const targetX = cx + Math.cos(p.angle) * (baseRx * ringScale + p.radiusOffset + breathe);
        const targetY = cy + Math.sin(p.angle) * (baseRy * ringScale + p.radiusOffset * 0.72 + breathe * 0.6);

        if (prefersReduced) {
          p.x = targetX;
          p.y = targetY;
        } else {
          // Organic spring attraction toward target orbital formation
          const pull = 0.008 + convergence * 0.022;
          p.vx += (targetX - p.x) * pull;
          p.vy += (targetY - p.y) * pull;

          // Subtle swirl tangentially during convergence for fluid motion
          if (convergence < 0.92) {
            const dxC = p.x - cx;
            const dyC = p.y - cy;
            const dC = Math.hypot(dxC, dyC) || 1;
            const swirl = (1 - convergence) * 0.09;
            p.vx += (-dyC / dC) * swirl;
            p.vy += (dxC / dC) * swirl;
          }

          // Gentle magnetic attraction / halo around pointer
          if (pointer.active && !isMobile) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 155 && dist > 26) {
              const force = (1 - dist / 155) * 0.28;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            } else if (dist <= 26 && dist > 0.1) {
              p.vx -= (dx / dist) * 0.15;
              p.vy -= (dy / dist) * 0.15;
            }
          }

          // Smooth damping
          p.vx *= 0.885;
          p.vy *= 0.885;
          p.x += p.vx;
          p.y += p.vy;
        }
      }

      // Draw delicate connecting filaments between nearby particles
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        let connections = 0;
        for (let j = i + 1; j < particles.length; j++) {
          if (connections >= 3) break;
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const strength = (1 - dist / maxLinkDist) * (0.28 + convergence * 0.72);
            ctx.strokeStyle = `rgba(${colors.accent}, ${(strength * colors.lineAlpha).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            connections++;
          }
        }

        // Subtle filament to cursor
        if (pointer.active && !isMobile) {
          const dP = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dP < 120) {
            const s = (1 - dP / 120) * 0.22;
            ctx.strokeStyle = `rgba(${colors.accent}, ${s.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw luminous dots with soft subtle depth halo
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const rgb = p.isAccent ? colors.accent : colors.neutral;
        const alpha = p.alpha * (0.45 + convergence * 0.55);

        if (p.isAccent && p.size > 1.7) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4.2);
          grad.addColorStop(0, `rgba(${rgb}, ${(alpha * colors.glowAlpha).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  );
}
