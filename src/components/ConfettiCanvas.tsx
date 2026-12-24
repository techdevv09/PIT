import { useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  trigger: number;
  intensity?: 'burst' | 'celebration';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  life: number;
  maxLife: number;
  shape: 'rect' | 'circle';
}

const COLORS = ['#ef4444', '#facc15', '#38bdf8', '#4ade80', '#f472b6', '#ffffff', '#a78bfa'];

export function ConfettiCanvas({ trigger, intensity = 'burst' }: ConfettiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (trigger <= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const count = intensity === 'celebration' ? 110 : 48;
    const particles: Particle[] = [];

    for (let i = 0; i < count; i += 1) {
      const fromSide = intensity === 'celebration' ? Math.random() : 0.5;
      const originX =
        intensity === 'celebration'
          ? width * (0.15 + fromSide * 0.7)
          : width * 0.5 + (Math.random() - 0.5) * 140;
      const originY =
        intensity === 'celebration' ? -16 - Math.random() * 60 : height * 0.42;

      const angle =
        intensity === 'celebration'
          ? Math.PI * 0.25 + Math.random() * Math.PI * 0.5
          : -Math.PI + Math.random() * Math.PI;
      const speed =
        intensity === 'celebration'
          ? 2 + Math.random() * 5
          : 4 + Math.random() * 7;

      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed * (intensity === 'celebration' ? (Math.random() > 0.5 ? 1 : -1) * 0.65 : 1),
        vy: intensity === 'celebration' ? 2 + Math.random() * 3.5 : Math.sin(angle) * speed - 2.5,
        size: 6 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.22,
        life: 0,
        maxLife: intensity === 'celebration' ? 150 + Math.random() * 80 : 65 + Math.random() * 35,
        shape: Math.random() > 0.35 ? 'rect' : 'circle',
      });
    }

    let rafId = 0;

    const frame = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const p of particles) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        alive = true;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += intensity === 'celebration' ? 0.08 : 0.22;
        p.vx *= 0.99;
        p.rotation += p.vr;

        const alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [trigger, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
