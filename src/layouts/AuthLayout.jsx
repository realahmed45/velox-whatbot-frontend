import { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import Logo from "@/components/Logo";
import OtaLogo from "@/components/OtaLogo";
import { AGENT_DEAL } from "@/config/agentProgram";

/* ─────────────────────────────────────────────────────────────────────────
 * Shared auth styling tokens — imported by Login / Register / Forgot /
 * Reset / Verify so every auth screen draws the same controls, in the
 * landing-page language: dark-outline fields, orange PILL buttons with
 * near-black text, heavy Bricolage titles.
 * ──────────────────────────────────────────────────────────────────────── */
export const AUTH_FIELD =
  "block w-full h-12 rounded-xl border border-ink-950/80 bg-white px-4 text-[15px] text-ink-950 placeholder:text-ink-400 transition-[border-color,box-shadow] duration-200 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15 disabled:opacity-60";
export const AUTH_LABEL = "mb-1.5 block text-[13px] font-semibold text-ink-950";
export const AUTH_BTN =
  "group relative inline-flex h-12 w-full select-none items-center justify-center gap-2 overflow-hidden rounded-full border border-ink-950 bg-brand-500 px-5 text-[15px] font-semibold text-onbrand transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";
export const AUTH_TITLE =
  "font-display text-[34px] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink-950 sm:text-[42px]";
export const AUTH_SUB = "mt-3 text-[15px] leading-relaxed text-ink-600";
export const AUTH_LINK =
  "font-semibold text-brand-600 underline-offset-4 transition-colors hover:underline";
export const AUTH_EYE =
  "absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-500 transition-colors hover:bg-peach hover:text-ink-950";
/** Orange full stop used at the end of every auth title. */
export const AUTH_DOT = "text-brand-500";
/** Icon tile above a title (forgot / reset / verify). */
export const AUTH_ICON =
  "mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-ink-950 bg-brand-500 text-onbrand shadow-[4px_4px_0_0_rgb(var(--ink-950))]";

export function AuthDivider({ children = "or" }) {
  return (
    <div className="relative flex items-center gap-3 py-1" role="separator">
      <span className="h-px flex-1 bg-ink-950/20" />
      <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-500">{children}</span>
      <span className="h-px flex-1 bg-ink-950/20" />
    </div>
  );
}

const POINTS = [
  "Rooms, rates & availability in sync on Booking.com, Airbnb, Expedia & Trip.com",
  "AI answers your Booking.com and Airbnb guests inside their inbox, 24/7",
  "No booking fees · live in about 10 minutes",
];

const AGENT_POINTS = [
  "Free to join, from any country",
  "Your own BOT- code by email once you're approved",
  `Earn ${AGENT_DEAL}`,
];

const STREAM = [
  { key: "booking", site: "Booking.com", guest: "Lukas", q: "Is there parking for a van?", a: "Yes! Free covered parking, we'll hold a spot for you." },
  { key: "airbnb", site: "Airbnb", guest: "Maya", q: "Our ferry lands at 1am, can we still check in?", a: "Of course! Night reception is open 24/7. See you tonight." },
  { key: "booking", site: "Booking.com", guest: "Chen", q: "可以延迟退房吗？", a: "可以，周日延迟到下午2点免费。" },
  { key: "airbnb", site: "Airbnb", guest: "Aisha", q: "Is breakfast included?", a: "Yes, served 7:30–10:30 on our terrace." },
];

/** A guest message, then the orange AI reply — Booking.com and Airbnb only (the inboxes the AI answers in). */
function MiniChat() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % STREAM.length), 3400);
    return () => clearInterval(t);
  }, [reduce]);
  const m = STREAM[i];
  return (
    <div className="relative w-full max-w-[420px]">
      <span aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[22px] bg-brand-500" />
      <div className="relative rounded-[22px] border border-ink-950 bg-white p-5" aria-live="polite">
        <div className="flex items-center justify-between text-[12.5px] text-ink-500">
          <span className="inline-flex items-center gap-2">
            <OtaLogo channelKey={m.key} size={22} /> {m.site} · {m.guest}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-brand-600">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> Live
          </span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
            <p className="ml-auto mt-4 w-fit max-w-[85%] rounded-2xl bg-ink-100 px-4 py-2.5 text-[14px] text-ink-900">{m.q}</p>
            <p className="mt-3 w-fit max-w-[90%] rounded-2xl bg-brand-500 px-4 py-2.5 text-[14px] font-medium text-onbrand">{m.a}</p>
            <p className="mt-2 text-[11.5px] text-ink-500">Written by Botlify AI · in 4 seconds</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** The orange "Please do not disturb" door hanger, gently swinging. */
function DoorHanger() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className="relative w-[210px] origin-top rounded-[22px] border border-ink-950 bg-brand-500 px-6 pb-6 pt-5 shadow-[0_30px_60px_-30px_rgb(var(--brand-500)/0.9)]"
      initial={{ rotate: 6 }}
      animate={reduce ? undefined : { rotate: [6, 2, 6] }}
      transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
    >
      <span className="mx-auto block h-[74px] w-[74px] rounded-full border border-ink-950 bg-cream" />
      <span className="mx-auto -mt-1 block h-4 w-2 border-x border-ink-950 bg-cream" />
      <p className="mt-4 text-center text-[9.5px] font-semibold uppercase tracking-[0.2em] text-ink-950">Please do not disturb</p>
      <p className="mt-2 text-center font-display text-[22px] font-extrabold leading-[1] tracking-[-0.04em] text-ink-950">The guests are taken care of.</p>
      <p className="mt-4 text-center text-[11px] font-semibold text-ink-950/80">— botlify.</p>
    </motion.div>
  );
}

/**
 * Auth shell — split screen on the cream canvas. Left: the form in a white,
 * dark-outlined card. Right (lg+): a peach panel with the swinging door
 * hanger and a live mini chat (guest message → orange AI reply).
 */
export default function AuthLayout() {
  const { pathname, search } = useLocation();
  const agent = pathname.startsWith("/agents") || /(^|[?&])as=agent(&|$)/.test(search);
  return (
    <div className="flex min-h-screen bg-cream font-sans text-ink-950 antialiased selection:bg-brand-500 selection:text-ink-950">
      {/* ── Form column ───────────────────────────────────────────── */}
      <div className="relative flex min-w-0 flex-1 flex-col px-4 py-5 sm:px-8 sm:py-6">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="Botlify home">
            <Logo size="sm" />
          </Link>
          <Link
            to="/"
            className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink-950 px-3.5 text-[13px] font-semibold text-ink-950 transition-colors hover:bg-ink-950 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Home
          </Link>
        </div>

        <main className="flex flex-1 items-center justify-center py-8 sm:py-12">
          <div className="w-full max-w-[440px] rounded-[22px] border border-ink-950 bg-white p-6 shadow-[8px_8px_0_0_rgb(var(--ink-950))] sm:p-9">
            <Outlet />
          </div>
        </main>

        <div className="flex flex-col items-center justify-between gap-2 text-center text-[12px] text-ink-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Botlify</p>
          <p>
            By continuing you agree to our{" "}
            <Link to="/terms" className="font-semibold text-ink-950 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="font-semibold text-ink-950 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      {/* ── Peach brand panel (lg+) ───────────────────────────────── */}
      <aside className="relative m-3 hidden w-[48%] max-w-[760px] flex-col overflow-hidden rounded-[28px] border border-ink-950 bg-offwhite lg:flex">
        <div className="relative flex flex-1 flex-col justify-center px-12 py-12 xl:px-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-600">
            {agent ? "Botlify agent program" : "The AI channel manager for hotels"}
          </p>
          <h2 className="mt-4 max-w-lg font-display text-[46px] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink-950 xl:text-[58px]">
            {agent ? (
              <>
                Bring hotels. <span className="text-brand-500">Earn every month.</span>
              </>
            ) : (
              <>
                Every guest answered. <span className="text-brand-500">Even at 3 a.m.</span>
              </>
            )}
          </h2>
          <ul className="mt-7 max-w-md space-y-2.5">
            {(agent ? AGENT_POINTS : POINTS).map((p) => (
              <li key={p} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink-700">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.6} />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-start gap-8">
            <div className="min-w-0 flex-1">
              <MiniChat />
            </div>
            <div className="hidden pt-2 xl:block">
              <DoorHanger />
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 text-[12.5px] text-ink-600">
            <span>Works with</span>
            <span className="flex items-center gap-2">
              <OtaLogo channelKey="booking" size={24} />
              <OtaLogo channelKey="airbnb" size={24} />
              <OtaLogo channelKey="trip" size={24} />
              <OtaLogo channelKey="expedia" size={24} />
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}
