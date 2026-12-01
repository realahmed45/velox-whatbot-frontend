/**
 * Digital UI kit — the shared "premium, digital" pieces used across the app,
 * auth and onboarding screens. White-first, orange brand, tokens only (they
 * flip for dark mode), transform/opacity motion, reduced-motion safe.
 *
 *   GlowCard       card with a gradient hairline border + cursor spotlight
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
export function GlowCard({ as: Tag = "div", className = "", innerClassName = "", glow = true, hover = true, children, ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      ref={ref}
      onPointerMove={glow ? onMove : undefined}
      className={clsx(
        "group/glow relative rounded-2xl p-px",
        "bg-[linear-gradient(140deg,rgb(var(--ink-200)),rgb(var(--ink-200)/0.6)_40%,rgb(var(--brand-500)/0.35)_100%)]",
        hover && "transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgb(var(--ink-950)/0.35)]",
        className,
      )}
      {...rest}
    >
      <div className={clsx("relative h-full overflow-hidden rounded-[15px] bg-white", innerClassName)}>
        {glow && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glow:opacity-100"
            style={{ background: "radial-gradient(320px circle at var(--gx) var(--gy), rgb(var(--brand-500) / 0.09), transparent 60%)" }}
          />
        )}
        <div className="relative h-full">{children}</div>
      </div>
    </Tag>
  );
}

/* ── GridBackdrop ─────────────────────────────────────────────────────── */
export function GridBackdrop({ className = "", aurora = true, dense = false }) {
  const size = dense ? "32px 32px" : "48px 48px";
  return (
    <div aria-hidden className={clsx("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(var(--ink-950) / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--ink-950) / 0.05) 1px, transparent 1px)",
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
    <div className={clsx("relative overflow-hidden rounded-xl bg-ink-100", className)}>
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
export function GlowIcon({ icon: Icon, className = "", size = "md" }) {
  const s = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const i = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span className={clsx("relative inline-grid shrink-0 place-items-center", s, className)}>
      <span aria-hidden className="absolute -inset-3 rounded-full bg-[radial-gradient(closest-side,rgb(var(--brand-500)/0.28),transparent)]" />
      <span className={clsx("relative grid place-items-center rounded-xl bg-brand-500 text-onbrand shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_-10px_rgb(var(--brand-500)/0.9)]", s)}>
        {Icon && <Icon className={i} strokeWidth={2} />}
      </span>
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
        {icon && <GlowIcon icon={icon} />}
        <div className="min-w-0">
          {kicker && <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-600">{kicker}</p>}
          <h1 className="mt-1 text-[28px] font-semibold leading-[1.05] tracking-[-0.04em] text-ink-950 sm:text-[34px]">{title}</h1>
          {subtitle && <p className="mt-1.5 max-w-2xl text-[14.5px] text-ink-500">{subtitle}</p>}
        </div>
      </div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div>}
    </motion.header>
  );
}
