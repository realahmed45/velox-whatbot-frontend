/**
 * Confetti — one tasteful burst in brand oranges, drawn on a canvas that
 * covers its positioned parent. Runs ~1.8s once, then removes itself.
 * Does nothing under prefers-reduced-motion. No dependencies.
 */
import { useEffect, useRef, useState } from "react";

const COLORS = ["#FF5A1F", "#FFA040", "#FFD26B", "#E8430F", "#FFC9A8"];

export default function Confetti({ pieces = 110, duration = 1800 }) {
  const ref = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return undefined;
    }
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const cx = width / 2;
    const cy = Math.min(height * 0.32, 220);
    const parts = Array.from({ length: pieces }, () => {
      const a = Math.random() * Math.PI * 2;
      const v = 4 + Math.random() * 7;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 4,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      };
    });

    const t0 = performance.now();
    let raf;
    const frame = (now) => {
      const k = (now - t0) / duration;
      ctx.clearRect(0, 0, width, height);
      for (const p of parts) {
        p.vy += 0.22;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - k * k);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (k < 1) raf = requestAnimationFrame(frame);
      else setDone(true);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [pieces, duration]);

  if (done) return null;
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-10 h-full w-full" />;
}
