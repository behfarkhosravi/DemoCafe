import React, { useEffect, useRef } from 'react';
import { useCafe } from '../context/CafeContext';

interface DustMote {
  x: number;
  y: number;
  z: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

export const AmbientBackdrop: React.FC = () => {
  const { theme, motionTargetRef } = useCafe();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lightWashRef = useRef<HTMLDivElement | null>(null);
  const currentRef = useRef({ x: 0, y: 0 });

  // Pure atmospheric ambient sunlight wash + dust motes (no cartoonish CSS shapes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: DustMote[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.4 + Math.random() * 0.85,
      r: Math.random() * 1.4 + 0.5,
      vx: (Math.random() - 0.3) * 0.16,
      vy: -(Math.random() * 0.22 + 0.05),
      alpha: Math.random() * 0.24 + 0.06,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    if (prefersReduced) {
      return () => window.removeEventListener('resize', handleResize);
    }

    let rafId = 0;
    const render = () => {
      currentRef.current.x += (motionTargetRef.current.x - currentRef.current.x) * 0.065;
      currentRef.current.y += (motionTargetRef.current.y - currentRef.current.y) * 0.065;

      const cx = currentRef.current.x;
      const cy = currentRef.current.y;

      if (lightWashRef.current) {
        lightWashRef.current.style.transform = `translate3d(${-cx * 28}px, ${-cy * 18}px, 0)`;
      }

      ctx.clearRect(0, 0, width, height);
      const isGolden = theme === 'golden';
      const driftX = cx * 0.32;
      const driftY = cy * 0.18;

      for (const p of particles) {
        p.x += p.vx + driftX * p.z;
        p.y += p.vy + driftY * p.z;
        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x > width + 8) p.x = -8;
        if (p.x < -8) p.x = width + 8;

        ctx.fillStyle = isGolden
          ? `rgba(246, 200, 145, ${p.alpha})`
          : `rgba(176, 126, 78, ${p.alpha * 0.55})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme, motionTargetRef]);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          ref={lightWashRef}
          className="absolute -inset-16 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 68% 54% at 18% 12%, var(--sunbeam) 0%, transparent 70%)',
          }}
        />
      </div>

      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />
    </>
  );
};
