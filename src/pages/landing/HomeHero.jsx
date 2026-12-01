/**
 * Homepage hero — "digital" edition.
 *
 *  - Backdrop: a fine dot grid lit by a soft orange spotlight that follows the
 *    cursor, plus a static orange aurora (painted once).
 *  - Centered type: kicker pill, huge tight headline with a shimmering orange
 *    word, staggered in.
 *  - Product window in 3D perspective that straightens as you scroll, holding
 *    the live AI inbox demo (guest message → AI types → "Sent by AI"),
 *    cycling Booking.com, Airbnb, Trip.com and Expedia.
 *  - Floating glass notification chips around the window.
 * Reduced motion → no tilt, no shimmer, finished demo state.
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BedDouble, CalendarDays, Check, Inbox, LayoutDashboard, RefreshCw, Settings, Sparkles, Zap } from "lucide-react";
import OtaLogo from "@/components/OtaLogo";
import BotlifyMark from "@/components/BotlifyMark";
import { useAuthStore } from "@/store/authStore";

const WRAP = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const SCENES = [
  { key: "booking", site: "Booking.com", guest: "Lukas Becker", meta: "Deluxe Double · 3 nights", q: "Hi! Is there parking for a small van?", a: "Hi Lukas! Yes, free covered parking right under the hotel, with space for a van. We'll hold a spot for you." },
  { key: "airbnb", site: "Airbnb", guest: "Maya Okafor", meta: "Garden Suite · arriving Friday", q: "Could we check in early, around 11am?", a: "Hi Maya! Your suite is ready from 12pm on Friday, so early check-in is on us. See you then!" },
  { key: "trip", site: "Trip.com", guest: "Chen Wei", meta: "Superior King · 2 nights", q: "请问可以延迟退房到下午两点吗？", a: "您好 Chen！可以的，周日延迟退房到下午2点免费。祝您入住愉快！" },
  { key: "expedia", site: "Expedia", guest: "Aisha Rahman", meta: "Pool Villa · tonight", q: "Our flight lands at 11pm, is late check-in okay?", a: "Of course, Aisha! Reception is open 24/7, so check in whenever you arrive. Safe travels." },
];

/* ── Live inbox (inside the product window) ─────────────────────────────── */
function LiveInbox() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState(reduce ? "sent" : "guest");
  const [typed, setTyped] = useState(reduce ? SCENES[0].a : "");
  const s = SCENES[i];

  useEffect(() => {
    if (reduce || !inView) return undefined;
    let t;
    if (phase === "guest") t = setTimeout(() => setPhase("typing"), 900);
    else if (phase === "typing") t = setTimeout(() => setPhase("writing"), 1100);
    else if (phase === "writing") {
      if (typed.length < s.a.length) t = setTimeout(() => setTyped(s.a.slice(0, typed.length + 2)), 22);
      else t = setTimeout(() => setPhase("sent"), 300);
    } else
      t = setTimeout(() => {
        setI((n) => (n + 1) % SCENES.length);
        setTyped("");
        setPhase("guest");
      }, 2600);
    return () => clearTimeout(t);
  }, [phase, typed, inView, reduce, s.a]);

  return (
    <div ref={ref} className="grid min-h-[380px] grid-cols-[210px_1fr] max-md:grid-cols-1">
      <ul className="border-r border-ink-200 p-2 max-md:hidden">
        <li className="px-2.5 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400">Conversations</li>
        {SCENES.map((x, k) => (
          <li key={x.key} className={`relative flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-[13px] transition-colors ${k === i ? "bg-brand-50 text-ink-950" : "text-ink-500"}`}>
            {k === i && <motion.span layoutId="hero-active" className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-brand-500" />}
            <OtaLogo channelKey={x.key} size={24} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{x.guest}</span>
              <span className="block truncate text-[11.5px] text-ink-400">{x.site}</span>
            </span>
            {k === i && phase !== "sent" && <span className="h-2 w-2 rounded-full bg-brand-500 shadow-[0_0_10px_rgba(255,90,31,0.9)]" />}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 p-5" aria-live="polite">
        <div className="flex items-center gap-2.5 border-b border-ink-100 pb-3">
          <OtaLogo channelKey={s.key} size={30} />
          <div className="leading-tight">
            <div className="text-[14px] font-semibold text-ink-950">{s.guest}</div>
            <div className="text-[12px] text-ink-500">
              {s.site} · {s.meta}
            </div>
          </div>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-1 text-[11px] font-semibold text-brand-600 ring-1 ring-brand-200">
            <Sparkles className="h-3 w-3" /> AI autopilot
          </span>
        </div>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`q-${i}`}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-ink-100 px-4 py-3 text-[14.5px] text-ink-900"
          >
            {s.q}
          </motion.div>
        </AnimatePresence>
        {phase === "typing" && (
          <div className="flex gap-1 self-end rounded-2xl bg-brand-50 px-4 py-3" aria-label="AI is writing">
            {[0, 1, 2].map((d) => (
              <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-brand-500" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.12 }} />
            ))}
          </div>
        )}
        {(phase === "writing" || phase === "sent") && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-[85%] self-end overflow-hidden rounded-2xl rounded-br-md border border-brand-200 bg-gradient-to-br from-brand-50 to-white px-4 py-3 text-[14.5px] text-ink-950">
            {typed}
            {phase === "writing" && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-brand-500" />}
          </motion.div>
        )}
        <div className="mt-auto flex h-7 items-center justify-end">
          <AnimatePresence>
            {phase === "sent" && (
              <motion.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[12px] font-semibold text-emerald-700">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                  <motion.path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35 }} />
                </svg>
                Sent by AI in {3 + (i % 3)}s
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ── Product window ─────────────────────────────────────────────────────── */
const SIDE = [
  [LayoutDashboard, "Today"],
  [Inbox, "Messages", true],
  [BedDouble, "Bookings"],
  [CalendarDays, "Calendar"],
  [Sparkles, "Train AI"],
  [Settings, "Settings"],
];
function ProductWindow() {
  return (
    <div className="overflow-hidden rounded-[22px] border border-ink-200 bg-white shadow-[0_60px_120px_-50px_rgba(10,10,10,0.45),0_0_0_1px_rgba(255,255,255,0.6)_inset]">
      <div className="flex items-center gap-2 border-b border-ink-200 bg-ink-50/80 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF6159]" />
        <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <div className="mx-auto flex h-7 w-[min(360px,60%)] items-center justify-center gap-1.5 rounded-md border border-ink-200 bg-white text-[12px] text-ink-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> app.botlify.site/inbox
        </div>
      </div>
      <div className="flex">
        <nav aria-hidden className="w-[64px] shrink-0 border-r border-ink-200 bg-ink-950 py-3 max-sm:hidden">
          <div className="flex justify-center pb-3">
            <BotlifyMark size={30} />
          </div>
          {SIDE.map(([I, l, on]) => (
            <div key={l} className="flex justify-center py-1.5">
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${on ? "bg-brand-500 text-onbrand shadow-[0_8px_20px_-8px_rgba(255,90,31,0.9)]" : "text-white/45"}`}>
                <I className="h-4 w-4" />
              </span>
            </div>
          ))}
        </nav>
        <div className="min-w-0 flex-1">
          <LiveInbox />
        </div>
      </div>
    </div>
  );
}

function Chip({ className, delay = 0, children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.9 + delay, type: "spring", stiffness: 260, damping: 22 }}
      className={`absolute z-20 hidden items-center gap-2.5 rounded-2xl border border-white/70 bg-white/80 px-3.5 py-2.5 text-[12.5px] shadow-[0_20px_40px_-20px_rgba(10,10,10,0.35)] backdrop-blur-md lg:flex ${className}`}
    >
      <motion.div className="flex items-center gap-2.5" animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 5, delay, ease: "easeInOut" }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

const WORDS = ["Every", "guest", "answered.", "Every", "booking", "site", "in", "sync."];

export default function HomeHero() {
  const isAuthed = !!useAuthStore((s) => s.token);
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.92, 1]);

  const onMove = (e) => {
    const r = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    sectionRef.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={sectionRef} onPointerMove={onMove} className="relative overflow-hidden [--mx:50%] [--my:30%]">
      {/* dot grid + cursor spotlight */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(10,10,10,0.12)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,black,transparent)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,90,31,0.9)_1.2px,transparent_1.2px)] bg-[size:22px_22px] opacity-60 [mask-image:radial-gradient(220px_circle_at_var(--mx)_var(--my),black,transparent)] motion-reduce:hidden" />
      <div aria-hidden className="absolute left-1/2 top-[-320px] -z-10 h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.22),rgba(255,160,64,0.08)_50%,transparent)]" />

      <div className={`${WRAP} pb-10 pt-16 text-center sm:pt-24`}>
        <motion.a
          href="#features"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-ink-200 bg-white/80 py-1.5 pl-1.5 pr-3.5 text-[13px] font-medium text-ink-700 shadow-sm backdrop-blur transition-colors hover:border-brand-300"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-ink-950 px-2.5 py-1 text-[11px] font-semibold text-white">
            <Zap className="h-3 w-3 text-brand-400" /> New
          </span>
          AI that replies inside Booking.com, Airbnb, Trip.com &amp; Expedia
          <ArrowRight className="h-3.5 w-3.5 text-ink-400 transition-transform group-hover:translate-x-0.5" />
        </motion.a>

        <h1 className="mx-auto mt-7 max-w-5xl text-[46px] font-semibold leading-[0.98] tracking-[-0.055em] text-ink-950 sm:text-[72px] lg:text-[92px]">
          {WORDS.map((w, k) => (
            <motion.span
              key={k}
              className={`inline-block pr-[0.2em] ${k === 2 ? "bg-[linear-gradient(110deg,#FF5A1F_20%,#FFB547_40%,#FF5A1F_60%,#C4260A_90%)] bg-[length:250%_100%] bg-clip-text text-transparent motion-safe:animate-[shine_5s_linear_infinite]" : ""}`}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + k * 0.06, type: "spring", stiffness: 280, damping: 24 }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <style>{`@keyframes shine{to{background-position:-250% 0}}`}</style>

        <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mx-auto mt-6 max-w-2xl text-[18px] leading-relaxed text-ink-600 sm:text-[19px]">
          The AI channel manager for hotels. Rooms, rates and availability in sync across every booking site, and every guest
          message answered in seconds, in their language, 24/7.
        </motion.p>

        <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to={isAuthed ? "/dashboard" : "/register"}
            className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-[10px] bg-brand-500 px-6 text-[15px] font-semibold text-onbrand shadow-[0_14px_34px_-12px_rgba(255,90,31,0.95),inset_0_1px_0_rgba(255,255,255,0.35)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]"
          >
            <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/40 transition-transform duration-700 group-hover:translate-x-[420%]" />
            <span className="relative">{isAuthed ? "Open dashboard" : "Start 3-day free trial"}</span>
            <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/pricing"
            className="inline-flex h-12 items-center rounded-[10px] border border-ink-200 bg-white/80 px-6 text-[15px] font-semibold text-ink-950 backdrop-blur transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink-400 active:scale-[0.98]"
          >
            See pricing
          </Link>
        </motion.div>

        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-ink-500">
          {["No booking fees", "3-day free trial", "Live in about 10 minutes"].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-brand-600" strokeWidth={2.5} /> {t}
            </span>
          ))}
        </motion.div>
      </div>

      <div className={`${WRAP} relative pb-24`} style={{ perspective: 1600 }}>
        <motion.div ref={frameRef} style={{ rotateX, scale, transformOrigin: "50% 0%" }} className="relative mx-auto max-w-6xl">
          <div aria-hidden className="absolute -inset-x-10 -bottom-10 top-10 -z-10 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,90,31,0.28),transparent_70%)] blur-2xl" />
          <ProductWindow />
          <Chip className="-left-10 top-24" delay={0}>
            <OtaLogo channelKey="booking" size={26} />
            <span className="text-left leading-tight">
              <b className="block text-ink-950">New reservation</b>
              <span className="text-ink-500">Deluxe Double · 3 nights</span>
            </span>
          </Chip>
          <Chip className="-right-8 top-10" delay={0.4}>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-500 text-onbrand">
              <RefreshCw className="h-3.5 w-3.5" />
            </span>
            <span className="text-left leading-tight">
              <b className="block text-ink-950">Synced to 4 sites</b>
              <span className="text-ink-500">Availability updated</span>
            </span>
          </Chip>
          <Chip className="-right-12 bottom-24" delay={0.8}>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-500 text-white">
              <Check className="h-4 w-4" />
            </span>
            <span className="text-left leading-tight">
              <b className="block text-ink-950">Guest answered</b>
              <span className="text-ink-500">in 4 seconds · Español</span>
            </span>
          </Chip>
        </motion.div>
      </div>
    </section>
  );
}
