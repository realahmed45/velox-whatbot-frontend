/**
 * UI kit in the Botlify landing language — cream canvas, white cards with a
 * thin DARK outline, orange hard offset shadow on featured/hover, Bricolage
 * headlines, pill controls. Tokens only (dark mode flips), reduced-motion safe.
 *
 *   GlowCard       dark-outline card; tone white|peach|orange|ink; lifts with
 *                  an orange offset shadow on hover
 *   GridBackdrop   faint line grid with a radial fade + optional orange aurora
 *   Shimmer        skeleton block with a moving sheen
 *   AnimatedNumber count-up for KPIs (once, when visible)
 *   StatusPulse    small live dot (pulsing ring) — the only infinite animation
 *   SectionHeader  kicker + big tight title + subtitle + actions
 *   GlowIcon       icon tile with a soft orange halo (empty states, headers)
 */
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";

/* ── GlowCard ─────────────────────────────────────────────────────────── */
const TONES = {
  white: "bg-white text-ink-950",
  peach: "bg-peach text-ink-950",
  orange: "bg-brand-500 text-onbrand",
  ink: "bg-ink-950 text-white",
};
export function GlowCard({ as: Tag = "div", className = "", innerClassName = "", tone = "white", featured = false, hover = true, glow, children, ...rest }) {
  void glow;
  return (
    <Tag
      className={clsx(
        "relative overflow-hidden rounded-[20px] border border-ink-950",
        TONES[tone] || TONES.white,
        featured && "shadow-[10px_10px_0_0_rgb(var(--brand-500))]",
        hover && "transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgb(var(--brand-500))]",
        className,
      )}
      {...rest}
    >
      <div className={clsx("relative h-full", innerClassName)}>{children}</div>
    </Tag>
  );
}

/* ── GridBackdrop ─────────────────────────────────────────────────────── */
export function GridBackdrop({ className = "", aurora = false, dense = false }) {
  const size = dense ? "32px 32px" : "48px 48px";
  return (
    <div aria-hidden className={clsx("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(var(--ink-950) / 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--ink-950) / 0.035) 1px, transparent 1px)",
          backgroundSize: size,
        }}
      />
      {aurora && (
        <div className="absolute left-1/2 top-[-240px] h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--brand-500)/0.14),transparent)]" />
      )}
    </div>
  );
}

/* ── Shimmer ──────────────────────────────────────────────────────────── */
export function Shimmer({ className = "" }) {
  return (
    <div className={clsx("relative overflow-hidden rounded-xl bg-peach/70", className)}>
      <div className="absolute inset-0 -translate-x-full animate-[blf-shimmer_1.4s_ease-in-out_infinite] bg-[linear-gradient(90deg,transparent,rgb(var(--white)/0.7),transparent)] motion-reduce:hidden" />
      <style>{`@keyframes blf-shimmer{to{transform:translateX(100%)}}`}</style>
    </div>
  );
}

/* ── AnimatedNumber ───────────────────────────────────────────────────── */
export function AnimatedNumber({ value = 0, prefix = "", suffix = "", decimals = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const target = Number(value) || 0;
  const [v, setV] = useState(reduce ? target : 0);
  const prev = useRef(0);
  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setV(target);
      return undefined;
    }
    const c = animate(prev.current, target, { duration: 1, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    prev.current = target;
    return () => c.stop();
  }, [inView, reduce, target]);
  return (
    <span ref={ref} className={clsx("tabular-nums", className)}>
      {prefix}
      {Number(v).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/* ── StatusPulse ──────────────────────────────────────────────────────── */
const PULSE = {
  live: "bg-emerald-500",
  pending: "bg-amber-500",
  error: "bg-rose-500",
  brand: "bg-brand-500",
  off: "bg-ink-300",
};
export function StatusPulse({ tone = "live", className = "" }) {
  const c = PULSE[tone] || PULSE.live;
  return (
    <span className={clsx("relative inline-flex h-2 w-2 shrink-0", className)}>
      {tone !== "off" && <span className={clsx("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:hidden", c)} />}
      <span className={clsx("relative inline-flex h-2 w-2 rounded-full", c)} />
    </span>
  );
}

/* ── GlowIcon ─────────────────────────────────────────────────────────── */
export function GlowIcon({ icon: Icon, className = "", size = "md", tone = "orange" }) {
  const s = size === "lg" ? "h-14 w-14 rounded-2xl" : size === "sm" ? "h-9 w-9 rounded-[10px]" : "h-11 w-11 rounded-xl";
  const i = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const t = tone === "ink" ? "bg-ink-950 text-brand-400" : tone === "peach" ? "bg-peach text-brand-700" : "bg-brand-500 text-onbrand";
  return (
    <span className={clsx("relative inline-grid shrink-0 place-items-center border border-ink-950", s, t, className)}>
      {Icon && <Icon className={i} strokeWidth={2} />}
    </span>
  );
}

/* ── SectionHeader ────────────────────────────────────────────────────── */
export function SectionHeader({ kicker, title, subtitle, icon, children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.header
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={clsx("mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}
    >
      <div className="flex min-w-0 items-start gap-4">
        {icon && <GlowIcon icon={icon} className="mt-1 max-sm:hidden" />}
        <div className="min-w-0">
          {kicker && <p className="kicker">{kicker}</p>}
          <h1 className="mt-1.5 font-display text-[30px] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink-950 sm:text-[40px]">{title}</h1>
          {subtitle && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-600">{subtitle}</p>}
        </div>
      </div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div>}
    </motion.header>
  );
}
