/**
 * Homepage hero — staggered headline, and a live product demo: a guest
 * message arrives in a booking-site inbox, the AI reply types itself in, then
 * "Sent by AI" checks off. It cycles through Booking.com, Airbnb, Trip.com and
 * Expedia and pauses while off-screen. Reduced motion → the finished state.
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import OtaLogo from "@/components/OtaLogo";
import { useAuthStore } from "@/store/authStore";

const WRAP = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const SCENES = [
  { key: "booking", site: "Booking.com", guest: "Lukas Becker", meta: "Deluxe Double · 3 nights", q: "Hi! Is there parking for a small van?", a: "Hi Lukas! Yes, free covered parking right under the hotel, with space for a van. We'll hold a spot for you." },
  { key: "airbnb", site: "Airbnb", guest: "Maya Okafor", meta: "Garden Suite · arriving Friday", q: "Could we check in early, around 11am?", a: "Hi Maya! Your suite is ready from 12pm on Friday, so early check-in is on us. See you then!" },
  { key: "trip", site: "Trip.com", guest: "Chen Wei", meta: "Superior King · 2 nights", q: "请问可以延迟退房到下午两点吗？", a: "您好 Chen！可以的，周日延迟退房到下午2点免费。祝您入住愉快！" },
  { key: "expedia", site: "Expedia", guest: "Aisha Rahman", meta: "Pool Villa · tonight", q: "Our flight lands at 11pm, is late check-in okay?", a: "Of course, Aisha! Reception is open 24/7, so check in whenever you arrive. Safe travels." },
];

const WORDS = ["Every", "guest", "answered.", "Every", "booking", "site", "in", "sync."];

function Demo() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState(reduce ? "sent" : "guest"); // guest → typing → writing → sent
  const [typed, setTyped] = useState(reduce ? SCENES[0].a : "");
  const s = SCENES[i];

  useEffect(() => {
    if (reduce || !inView) return;
    let t;
    if (phase === "guest") t = setTimeout(() => setPhase("typing"), 900);
    else if (phase === "typing") t = setTimeout(() => setPhase("writing"), 1100);
    else if (phase === "writing") {
      if (typed.length < s.a.length) t = setTimeout(() => setTyped(s.a.slice(0, typed.length + 2)), 22);
      else t = setTimeout(() => setPhase("sent"), 300);
    } else if (phase === "sent")
      t = setTimeout(() => {
        setI((n) => (n + 1) % SCENES.length);
        setTyped("");
        setPhase("guest");
      }, 2600);
    return () => clearTimeout(t);
  }, [phase, typed, inView, reduce, s.a]);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_40%,rgba(255,90,31,0.18),transparent_70%)]" />
      <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-[0_40px_80px_-40px_rgba(10,10,10,0.35),0_2px_6px_rgba(10,10,10,0.04)]">
        <div className="flex items-center gap-2 border-b border-ink-200 bg-ink-50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-300" />
          <span className="ml-3 text-[12px] font-medium text-ink-500">Botlify · Inbox</span>
        </div>
        <div className="grid grid-cols-[180px_1fr] max-sm:grid-cols-1">
          <ul className="border-r border-ink-200 p-2 max-sm:hidden">
            {SCENES.map((x, k) => (
              <li
                key={x.key}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors ${k === i ? "bg-brand-50 text-ink-950" : "text-ink-500"}`}
              >
                <OtaLogo channelKey={x.key} size={22} />
                <span className="truncate font-medium">{x.guest.split(" ")[0]}</span>
                {k === i && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-500" />}
              </li>
            ))}
          </ul>
          <div className="flex min-h-[340px] flex-col gap-3 p-5" aria-live="polite">
            <div className="flex items-center gap-2.5">
              <OtaLogo channelKey={s.key} size={28} />
              <div className="leading-tight">
                <div className="text-[14px] font-semibold text-ink-950">{s.guest}</div>
                <div className="text-[12px] text-ink-500">
                  {s.site} · {s.meta}
                </div>
              </div>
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
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-[85%] self-end rounded-2xl rounded-br-md border border-brand-200 bg-brand-50 px-4 py-3 text-[14.5px] text-ink-950"
              >
                {typed}
                {phase === "writing" && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-brand-500" />}
              </motion.div>
            )}
            <div className="mt-auto flex h-7 items-center justify-end">
              <AnimatePresence>
                {phase === "sent" && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[12px] font-semibold text-emerald-700"
                  >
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
      </div>
    </div>
  );
}

export default function HomeHero() {
  const isAuthed = !!useAuthStore((s) => s.token);
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,10,10,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div aria-hidden className="absolute left-1/2 top-[-280px] -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.22),transparent)]" />
      <div className={`${WRAP} grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-20`}>
        <div>
          <motion.a
            href="#features"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[13px] font-medium text-ink-700 shadow-sm transition-colors hover:border-brand-300"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-500 px-2 py-0.5 text-[11px] font-semibold text-onbrand">
              <Sparkles className="h-3 w-3" /> AI
            </span>
            The AI channel manager for hotels
            <ArrowRight className="h-3.5 w-3.5 text-ink-400" />
          </motion.a>
          <h1 className="mt-6 text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] text-ink-950 sm:text-[64px] lg:text-[72px]">
            {WORDS.map((w, k) => (
              <motion.span
                key={k}
                className={`inline-block pr-[0.22em] ${k === 2 ? "text-brand-500" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + k * 0.06, type: "spring", stiffness: 300, damping: 26 }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink-600"
          >
            Botlify keeps rooms, rates and availability in sync across Booking.com, Airbnb, Trip.com and Expedia, and its AI
            answers every guest inside those inboxes, in their language, 24/7.
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-8 flex flex-wrap gap-3">
            <Link
              to={isAuthed ? "/dashboard" : "/register"}
              className="group inline-flex h-12 items-center gap-2 rounded-[10px] bg-brand-500 px-6 text-[15px] font-semibold text-onbrand shadow-[0_12px_30px_-12px_rgba(255,90,31,0.9)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]"
            >
              {isAuthed ? "Open dashboard" : "Start 3-day free trial"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex h-12 items-center rounded-[10px] border border-ink-200 bg-white px-6 text-[15px] font-semibold text-ink-950 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink-400 active:scale-[0.98]"
            >
              See pricing
            </Link>
          </motion.div>
          <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-500">
            {["No booking fees", "3-day free trial", "Set up in about 10 minutes"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand-600" strokeWidth={2.5} /> {t}
              </span>
            ))}
          </motion.div>
        </div>
        <motion.div initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.3, type: "spring", stiffness: 120, damping: 22 }}>
          <Demo />
        </motion.div>
      </div>
    </section>
  );
}
