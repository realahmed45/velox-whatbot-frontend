/**
 * Homepage hero (owner's design, Dec 2026).
 *
 * Left: "New" pill, giant Bricolage headline "Every guest answered. Even at
 * 3 a.m.", copy, pill CTAs, checks.
 * Right: the NIGHT DESK — a light, physical scene instead of a black slab:
 *  - a cream "front desk" card with a thin dark outline and an orange hard
 *    shadow, tilting gently toward the cursor (3D),
 *  - a big live clock (03:12, the colon blinks in orange),
 *  - guest messages arriving from Booking.com and Airbnb, each answered by an
 *    orange AI reply that types itself in,
 *  - an orange room key tag swinging from the card ("Room 214 · AI on duty"),
 *  - a peach hotel keycard peeking out behind.
 * Reduced motion → static, finished state.
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check, Moon } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

const WRAP = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

const MSGS = [
  { site: "Booking.com", dot: "bg-[#2563EB]", guest: "Lukas", time: "03:11", q: "Gibt es einen Parkplatz für einen kleinen Van?", a: "Ja! Kostenloser Parkplatz direkt am Hotel, auch für Vans.", lang: "Deutsch" },
  { site: "Airbnb", dot: "bg-[#F43F5E]", guest: "Maya", time: "03:12", q: "Our ferry lands at 1am, can we still check in?", a: "Of course! Our night reception is open 24/7. See you tonight.", lang: "English" },
];

function Typed({ text, start, reduce }) {
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce || !start) return undefined;
    setN(0);
    const t = setInterval(() => setN((x) => (x >= text.length ? (clearInterval(t), x) : x + 2)), 24);
    return () => clearInterval(t);
  }, [text, start, reduce]);
  return (
    <>
      {text.slice(0, n)}
      {n < text.length && <span className="ml-0.5 inline-block h-[14px] w-[2px] translate-y-0.5 animate-pulse bg-ink-950" />}
    </>
  );
}

function NightDesk() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 18 });
  const [step, setStep] = useState(reduce ? 4 : 0); // 0 q1, 1 a1, 2 q2, 3 a2, 4 reservation
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setBlink((b) => !b), 900);
    return () => clearInterval(t);
  }, [reduce]);
  useEffect(() => {
    if (reduce) return undefined;
    const d = [900, 2400, 1000, 2600, 4200][step];
    const t = setTimeout(() => setStep((s) => (s + 1) % 5), d);
    return () => clearTimeout(t);
  }, [step, reduce]);

  const onMove = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const show = (k) => (reduce ? true : step >= k || step === 4);
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className="relative mx-auto w-full max-w-[520px] [perspective:1400px]">
      {/* peach keycard peeking out behind */}
      <div aria-hidden className="absolute -right-4 top-10 h-[86%] w-[92%] rotate-[5deg] rounded-[28px] border border-ink-950 bg-peach sm:-right-8">
        <div className="absolute bottom-6 right-6 h-9 w-12 rounded-md bg-gradient-to-br from-[#E9C88A] to-[#C9A15A] ring-1 ring-ink-950/30" />
      </div>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative rounded-[28px] border border-ink-950 bg-white p-5 shadow-[12px_12px_0_0_rgb(var(--brand-500))] sm:p-7">
        {/* swinging key tag */}
        <motion.div
          aria-hidden
          className="absolute -left-5 -top-9 z-10 origin-top sm:-left-8"
          animate={reduce ? undefined : { rotate: [-6, 5, -6] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
        >
          <div className="mx-auto h-6 w-px bg-ink-950" />
          <div className="relative w-[112px] rounded-b-[44px] rounded-t-[14px] border border-ink-950 bg-brand-500 px-3 pb-6 pt-7 text-center">
            <span className="absolute left-1/2 top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-ink-950 bg-cream" />
            <div className="font-display text-[22px] font-extrabold leading-none tracking-[-0.04em] text-ink-950">214</div>
            <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-ink-950">AI on duty</div>
          </div>
        </motion.div>

        <div className="flex items-center justify-between text-[13px] text-ink-600">
          <span className="inline-flex items-center gap-2 pl-16 sm:pl-14">
            <Moon className="h-4 w-4 text-brand-600" /> Night desk · Aster Suites
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-brand-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Live
          </span>
        </div>
        <div className="mt-3 font-display text-[64px] font-extrabold leading-none tracking-[-0.05em] text-ink-950 sm:text-[80px]">
          03<span className={`transition-opacity duration-200 ${blink ? "text-brand-500" : "text-brand-500/20"}`}>:</span>12
        </div>
        <p className="mt-1 text-[14px] text-ink-600">You're asleep. Botlify isn't.</p>

        <div className="mt-5 space-y-3">
          {MSGS.map((m, k) => (
            <AnimatePresence key={m.guest}>
              {show(k * 2) && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 320, damping: 28 }} className="rounded-2xl border border-ink-950/80 bg-cream p-3.5">
                  <div className="flex items-center justify-between text-[12px] text-ink-500">
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} /> {m.site} · {m.guest}
                    </span>
                    <span className="tabular-nums">{m.time}</span>
                  </div>
                  <p className="mt-1.5 text-[14px] font-semibold text-ink-950">{m.q}</p>
                  {show(k * 2 + 1) && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2.5 rounded-xl bg-brand-500 px-3.5 py-2.5 text-[13.5px] font-medium text-onbrand">
                      <Typed text={m.a} start={step === k * 2 + 1} reduce={reduce || step > k * 2 + 1} />
                    </motion.div>
                  )}
                  {show(k * 2 + 1) && <p className="mt-1.5 text-[11.5px] font-medium text-brand-600">Answered in {4 - k} seconds · {m.lang}</p>}
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>
        <motion.div
          animate={{ opacity: show(4) ? 1 : 0.35 }}
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-full border border-ink-950 bg-white px-4 py-2.5 text-[12.5px]"
        >
          <span>
            <b className="text-ink-950">New reservation</b> <span className="text-ink-600">· Deluxe Double · 3 nights</span>
          </span>
          <span className="font-semibold text-brand-600">Synced to 4 sites</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function HomeHero() {
  const isAuthed = !!useAuthStore((s) => s.token);
  const reduce = useReducedMotion();
  const rise = (d) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, type: "spring", stiffness: 260, damping: 26 } });
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className={`${WRAP} grid items-center gap-16 pb-20 pt-10 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-28`}>
        <div>
          <motion.span {...rise(0)} className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-ink-950/15 bg-white py-1 pl-1 pr-4 text-[12.5px] text-ink-700">
            <span className="rounded-full bg-ink-950 px-2.5 py-0.5 text-[11.5px] font-semibold text-white">New</span>
            <span className="truncate">AI that replies inside Booking.com, Airbnb, Trip.com &amp; Expedia</span>
          </motion.span>
          <motion.h1 {...rise(0.06)} className="mt-6 font-display text-[54px] font-extrabold leading-[0.9] tracking-[-0.06em] text-ink-950 sm:text-[84px] lg:text-[100px]">
            Every guest answered. Even at <span className="text-brand-500">3&nbsp;a.m.</span>
          </motion.h1>
          <motion.p {...rise(0.14)} className="mt-7 max-w-[520px] text-[18px] leading-[1.6] text-ink-600 sm:text-[19px]">
            Botlify is the AI channel manager for hotels. Rooms, rates and availability stay in sync on every booking site, and every guest
            message gets a reply in seconds, in their language, 24/7.
          </motion.p>
          <motion.div {...rise(0.2)} className="mt-9 flex flex-wrap gap-3">
            <Link to={isAuthed ? "/dashboard" : "/register"} className="inline-flex h-[52px] items-center rounded-full bg-brand-500 px-7 text-[16px] font-semibold text-onbrand transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]">
              {isAuthed ? "Open dashboard" : "Start 3-day free trial"}
            </Link>
            <a href="#try" className="group inline-flex h-[52px] items-center gap-1.5 rounded-full border-[1.5px] border-ink-950 px-6 text-[16px] font-semibold text-ink-950 transition-colors duration-200 hover:bg-ink-950 hover:text-white">
              See it answer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>
          <motion.div {...rise(0.26)} className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-600">
            {["No booking fees", "3-day free trial", "Live in about 10 minutes"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand-600" strokeWidth={2.6} /> {t}
              </span>
            ))}
          </motion.div>
        </div>
        <motion.div {...rise(0.2)} className="px-4 pt-6 sm:px-8 lg:px-0">
          <NightDesk />
        </motion.div>
      </div>
    </section>
  );
}
