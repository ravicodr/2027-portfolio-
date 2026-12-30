'use client';

import { useEffect, useRef } from 'react';

interface Bat { x: number; y: number; s: number; vx: number; vy: number; ph: number; fs: number; wob: number; }

function drawBat(ctx: CanvasRenderingContext2D, b: Bat, t: number) {
  const flap = Math.sin(t * b.fs + b.ph);
  const s = b.s;
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(Math.atan2(b.vy, b.vx) * 0.25);
  for (const side of [-1, 1]) {
    const tipY = -flap * s * 0.9;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(side * s * 0.5, -s * 0.45 * flap - s * 0.2, side * s, tipY - s * 0.15, side * s * 1.7, tipY);
    ctx.quadraticCurveTo(side * s * 1.35, tipY + s * 0.5, side * s * 1.1, tipY * 0.45 + s * 0.38);
    ctx.quadraticCurveTo(side * s * 0.85, tipY * 0.25 + s * 0.1, side * s * 0.65, s * 0.42);
    ctx.quadraticCurveTo(side * s * 0.4, s * 0.12, side * s * 0.22, s * 0.36);
    ctx.lineTo(0, s * 0.3);
    ctx.closePath();
    ctx.fill();
  }
  ctx.beginPath();
  ctx.ellipse(0, s * 0.12, s * 0.17, s * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-s * 0.13, -s * 0.12); ctx.lineTo(-s * 0.1, -s * 0.42); ctx.lineTo(-s * 0.02, -s * 0.14);
  ctx.moveTo(s * 0.13, -s * 0.12); ctx.lineTo(s * 0.1, -s * 0.42); ctx.lineTo(s * 0.02, -s * 0.14);
  ctx.fill();
  ctx.restore();
}

export default function BatSwarm({ color = '10,10,12' }: { color?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, lastY = window.scrollY, push = 0;
    const mouse = { x: -9999, y: -9999 };
    let bats: Bat[] = [];

    const spawn = (initial: boolean): Bat => {
      const s = 5 + Math.random() ** 2 * 20;
      return {
        x: initial ? Math.random() * w : -40,
        y: Math.random() * h * 0.95,
        s,
        vx: (0.6 + Math.random() * 1.4) * (1 + (20 - s) / 40),
        vy: -0.15 - Math.random() * 0.35,
        ph: Math.random() * 6.28,
        fs: 0.012 + Math.random() * 0.01,
        wob: Math.random() * 6.28,
      };
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 640 ? 60 : 180;
      bats = Array.from({ length: count }, () => spawn(true));
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };

    const frame = (t: number) => {
      const dy = window.scrollY - lastY; lastY = window.scrollY;
      push = push * 0.92 + dy * 0.06;
      ctx.clearRect(0, 0, w, h);
      for (const b of bats) {
        if (!reduce) {
          b.wob += 0.02;
          b.x += b.vx * (1 + Math.min(Math.abs(push), 4) * 0.5); b.y += b.vy + Math.sin(b.wob) * 0.6 - push * (b.s / 12);
          const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 120) { b.x += (dx / d) * 2.2; b.y += (dy / d) * 2.2; }
          if (b.x > w + 60 || b.y < -60 || b.y > h + 80) Object.assign(b, spawn(false));
        }
        ctx.fillStyle = `rgba(${color},${0.35 + Math.min(b.s / 25, 1) * 0.6})`;
        drawBat(ctx, b, t);
      }
      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [color]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
