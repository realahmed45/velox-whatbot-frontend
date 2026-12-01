import { useEffect, useState } from "react";
import { Outlet, Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Check, CheckCheck, Sparkles } from "lucide-react";
import Logo from "@/components/Logo";
import OtaLogo from "@/components/OtaLogo";

/* ─────────────────────────────────────────────────────────────────────────
 * Shared auth styling tokens — imported by Login / Register / Forgot /
 * Reset / Verify so every auth screen draws the exact same controls.
 * Orange / black / white: crisp 1px fields with an orange focus ring and an
 * orange primary button with BLACK text (AA) that presses down on click.
 * ──────────────────────────────────────────────────────────────────────── */
export const AUTH_FIELD =
  "block w-full h-12 rounded-xl border border-ink-200 bg-white px-4 text-[15px] text-ink-950 shadow-[0_1px_2px_rgb(var(--ink-950)/0.04)] placeholder:text-ink-400 transition-[border-color,box-shadow] duration-200 hover:border-ink-300 focus:border-brand-500 focus:outline-none focus:shadow-[0_0_0_4px_rgb(var(--brand-500)/0.14),0_8px_24px_-12px_rgb(var(--brand-500)/0.45)] disabled:opacity-60";
export const AUTH_LABEL = "mb-1.5 block text-[13px] font-semibold text-ink-950";
export const AUTH_BTN =
  "group relative inline-flex h-12 w-full select-none items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand-500 px-4 text-[15px] font-semibold text-onbrand shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_12px_28px_-12px_rgb(var(--brand-500)/0.9)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-px hover:bg-brand-400 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_18px_36px_-14px_rgb(var(--brand-500)/0.95)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";
export const AUTH_TITLE =
  "text-[32px] font-semibold leading-[1.02] tracking-[-0.045em] text-ink-950 sm:text-[40px]";
export const AUTH_SUB = "mt-3 text-[15px] leading-relaxed text-ink-500";
export const AUTH_LINK =
  "font-semibold text-ink-950 underline decoration-brand-500 decoration-2 underline-offset-4 transition-colors hover:text-brand-600";
export const AUTH_EYE =
  "absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-500 transition-colors hover:bg-brand-50 hover:text-ink-950";
/** Orange full stop used at the end of every auth title. */
export const AUTH_DOT = "text-brand-600";
/** Icon tile above a title (forgot / reset / verify). */
export const AUTH_ICON =
  "mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-onbrand shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_28px_-12px_rgb(var(--brand-500)/0.9)]";

export function AuthDivider({ children = "or" }) {
  return (
    <div className="relative flex items-center gap-3 py-1" role="separator">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ink-200" />
      <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-ink-400">{children}</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-ink-200" />
    </div>
  );
}

const POINTS = [
  "Rooms, rates & availability synced across Booking.com, Airbnb, Trip.com & Expedia",
  "AI answers guests inside every booking-site inbox, 24/7, in their language",
  "No booking fees · live in about 10 minutes",
];

const STREAM = [
  { key: "booking", site: "Booking.com", guest: "Lukas", q: "Is there parking for a van?", a: "Yes, free covered parking. We'll hold a spot for you." },
  { key: "airbnb", site: "Airbnb", guest: "Maya", q: "Can we check in at 11am?", a: "Your room is ready from 12pm, early check-in is on us." },
  { key: "trip", site: "Trip.com", guest: "Chen", q: "可以延迟退房吗？", a: "可以，周日延迟到下午2点免费。" },
  { key: "expedia", site: "Expedia", guest: "Aisha", q: "We land at 11pm, is that ok?", a: "Of course, reception is open 24/7. Safe travels!" },
];

/** A live stream of AI replies arriving from the four booking sites. */
function ReplyStream() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? STREAM.length : 1);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setN((x) => x + 1), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  const items = Array.from({ length: Math.min(3, n) }, (_, i) => {
    const k = n - 1 - i;
    return { ...STREAM[k % STREAM.length], id: k };
  });
  return (
    <div className="relative h-[330px] w-full max-w-[440px]">
      <AnimatePresence initial={false}>
        {items.map((m, i) => (
          <motion.div
            key={m.id}
            layout
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1 - i * 0.28, y: i * 104, scale: 1 - i * 0.04 }}
            exit={{ opacity: 0, y: 330, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="absolute inset-x-0 top-0 rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] backdrop-blur-md"
            style={{ zIndex: 10 - i }}
          >
            <div className="flex items-center gap-2.5">
              <OtaLogo channelKey={m.key} size={26} />
              <p className="flex-1 truncate text-[13px] font-semibold text-white">
                {m.guest} <span className="font-normal text-white/50">· {m.site}</span>
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                <CheckCheck className="h-3 w-3" /> Sent
              </span>
            </div>
            <p className="mt-2 truncate text-[13px] text-white/60">{m.q}</p>
            <p className="mt-1.5 flex items-start gap-1.5 text-[13.5px] font-medium text-white">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />
              <span className="line-clamp-2">{m.a}</span>
            </p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * Auth shell — split screen. Form on white (left, faint grid); from lg up a
 * near-black brand panel (the one contrast surface) with an orange grid, two
 * light beams sweeping across it and a live stream of AI replies arriving
 * from Booking.com, Airbnb, Trip.com and Expedia.
 */
export default function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-white font-geist text-ink-950 antialiased selection:bg-brand-500 selection:text-ink-950">
      {/* ── Form column ───────────────────────────────────────────── */}
      <div className="relative isolate flex min-w-0 flex-1 flex-col px-4 py-5 sm:px-8 sm:py-6">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_45%,black,transparent)] [background-image:linear-gradient(to_right,rgb(var(--ink-950)/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--ink-950)/0.045)_1px,transparent_1px)] [background-size:44px_44px]" />
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="Botlify home">
            <Logo size="sm" />
          </Link>
          <Link
            to="/"
            className="group inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-ink-600 ring-1 ring-ink-200 transition-colors hover:text-ink-950 hover:ring-ink-400"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Home
          </Link>
        </div>

        <main className="flex flex-1 items-center justify-center py-10 sm:py-14">
          <div className="w-full max-w-[440px] rounded-3xl border border-ink-200 bg-white/90 p-6 shadow-[0_30px_80px_-40px_rgb(var(--ink-950)/0.35)] sm:p-9">
            <Outlet />
          </div>
        </main>

        <div className="flex flex-col items-center justify-between gap-2 text-center text-[12px] text-ink-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Botlify</p>
          <p>
            By continuing you agree to our{" "}
            <Link to="/terms" className="font-medium text-ink-950 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="font-medium text-ink-950 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      {/* ── Brand panel (lg+) ─────────────────────────────────────── */}
      <aside className="relative m-3 hidden w-[48%] max-w-[760px] flex-col overflow-hidden rounded-[28px] bg-ink-950 text-white lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full [background:radial-gradient(closest-side,rgb(var(--brand-500)/0.35),transparent)]"
        />
        {/* two light beams sweeping across the grid */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
          <span className="absolute top-[22%] h-px w-1/2 animate-[blf-beam_6s_linear_infinite] bg-gradient-to-r from-transparent via-brand-400 to-transparent" />
          <span className="absolute top-[64%] h-px w-1/3 animate-[blf-beam_8s_linear_2s_infinite] bg-gradient-to-r from-transparent via-brand-500 to-transparent" />
          <style>{`@keyframes blf-beam{from{transform:translateX(-110%)}to{transform:translateX(320%)}}`}</style>
        </div>
        <div className="relative flex flex-1 flex-col justify-center px-12 py-14 xl:px-16">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 py-1 pl-1 pr-3.5 text-[12.5px] text-white/75">
            <span className="rounded-full bg-brand-500 px-2 py-0.5 text-[10.5px] font-bold tracking-[0.06em] text-ink-950">
              AI
            </span>
            The channel manager for hotels
          </p>
          <h2 className="mt-7 max-w-lg text-[48px] font-semibold leading-[0.95] tracking-[-0.05em] xl:text-[60px]">
            Every calendar in sync. <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-brand-500 bg-clip-text text-transparent">Every guest answered.</span>
          </h2>
          <ul className="mt-8 max-w-md space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-white/70">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500">
                  <Check className="h-3 w-3 text-ink-950" strokeWidth={3.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <ReplyStream />
          </div>

          <div className="mt-10 flex items-center gap-3 text-[12.5px] text-white/55">
            <span>Works with</span>
            <span className="flex items-center gap-2">
              <OtaLogo channelKey="airbnb" size={24} />
              <OtaLogo channelKey="booking" size={24} />
              <OtaLogo channelKey="expedia" size={24} />
              <OtaLogo channelKey="trip" size={24} />
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}
