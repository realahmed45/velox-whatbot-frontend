/**
 * Homepage sections after the hero. White-first; ONE near-black band (the AI
 * demo). Motion: fade-up reveals once per element, cursor spotlight on bento
 * cards, small looping micro-animations, a progress line drawn by scroll,
 * number tickers, an animated monthly/yearly price toggle and FAQ accordion.
 * Everything respects prefers-reduced-motion.
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Bot, CalendarDays, Check, ChevronDown, GraduationCap, Hand, Languages, RefreshCw, Sparkles } from "lucide-react";
import OtaLogo from "@/components/OtaLogo";
import BotlifyMark from "@/components/BotlifyMark";
import { FALLBACK_PLANS } from "@/components/billing/PlanGrid";

const WRAP = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
const EASE = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, className = "", y = 18 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Kicker({ children, dark = false }) {
  return <p className={`text-[13px] font-semibold uppercase tracking-[0.14em] ${dark ? "text-brand-400" : "text-brand-600"}`}>{children}</p>;
}
function Title({ children, dark = false, className = "" }) {
  return (
    <h2 className={`mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[48px] ${dark ? "text-white" : "text-ink-950"} ${className}`}>
      {children}
    </h2>
  );
}

/* ── Channel marquee ─────────────────────────────────────────────────── */
const STRIP = [
  ["booking", "Booking.com"],
  ["airbnb", "Airbnb"],
  ["trip", "Trip.com"],
  ["expedia", "Expedia"],
];
export function ChannelMarquee() {
  const row = (hidden) => (
    <div className="flex shrink-0 items-center gap-14 pr-14" aria-hidden={hidden}>
      {[...STRIP, ...STRIP].map(([k, n], i) => (
        <span key={i} className="inline-flex items-center gap-3 whitespace-nowrap text-[20px] font-semibold tracking-[-0.02em] text-ink-800">
          <OtaLogo channelKey={k} size={30} /> {n}
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="Works with Booking.com, Airbnb, Trip.com and Expedia" className="border-y border-ink-200 bg-offwhite py-7">
      <p className="mb-5 text-center text-[13px] font-medium text-ink-500">One connection. Four booking sites. One calendar.</p>
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="flex animate-[marquee_28s_linear_infinite] motion-reduce:animate-none">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}

/* ── Bento ───────────────────────────────────────────────────────────── */
function Spot({ className = "", children }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      className={`group relative overflow-hidden rounded-2xl border border-ink-200 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_48px_-28px_rgba(10,10,10,0.3)] ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(360px circle at var(--x) var(--y), rgba(255,90,31,0.10), transparent 60%)" }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
function CardHead({ Icon, title, body }) {
  return (
    <>
      <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <Icon className="h-5 w-5" strokeWidth={1.9} />
      </span>
      <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-ink-950">{title}</h3>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-600">{body}</p>
    </>
  );
}
function BubblesLoop() {
  const lines = ["Is breakfast included?", "Yes, from 7 to 10:30am.", "Can I bring my dog?", "Small dogs are welcome."];
  const [n, setN] = useState(1);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return setN(4);
    const t = setInterval(() => setN((x) => (x >= 4 ? 1 : x + 1)), 1400);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <div className="mt-5 flex h-[150px] flex-col justify-end gap-2">
      <AnimatePresence initial={false}>
        {lines.slice(0, n).map((l, i) => (
          <motion.div
            key={l}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-[13px] ${i % 2 ? "self-end bg-brand-50 text-ink-950 ring-1 ring-brand-200" : "self-start bg-ink-100 text-ink-800"}`}
          >
            {l}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
function SyncLoop() {
  return (
    <div className="mt-6 flex items-center justify-between">
      {["booking", "airbnb"].map((k) => (
        <OtaLogo key={k} channelKey={k} size={36} />
      ))}
      <motion.span className="grid h-12 w-12 place-items-center rounded-full bg-brand-500 text-onbrand shadow-[0_10px_24px_-10px_rgba(255,90,31,0.9)]" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
        <RefreshCw className="h-5 w-5" />
      </motion.span>
      {["trip", "expedia"].map((k) => (
        <OtaLogo key={k} channelKey={k} size={36} />
      ))}
    </div>
  );
}
function LanguageLoop() {
  const words = ["Hello", "Hola", "Bonjour", "Hallo", "你好", "Halo", "Ciao"];
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 1300);
    return () => clearInterval(t);
  }, [reduce, words.length]);
  return (
    <div className="mt-5 h-[56px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div key={words[i]} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.3 }} className="text-[44px] font-semibold tracking-[-0.04em] text-brand-500">
          {words[i]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
function CalendarLoop() {
  const reduce = useReducedMotion();
  const booked = [2, 3, 4, 9, 10, 15, 16, 17, 18, 23, 24];
  return (
    <div className="mt-5 grid grid-cols-7 gap-1.5">
      {Array.from({ length: 28 }, (_, d) => (
        <motion.span
          key={d}
          className={`aspect-square rounded-md ${booked.includes(d) ? "bg-brand-500" : "bg-ink-100"}`}
          initial={reduce ? false : { scale: booked.includes(d) ? 0.4 : 1, opacity: booked.includes(d) ? 0 : 1 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: booked.indexOf(d) * 0.06 }}
        />
      ))}
    </div>
  );
}
function HandoffLoop() {
  const [ai, setAi] = useState(true);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setAi((x) => !x), 2200);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <div className="mt-5 flex items-center gap-3">
      <div className="relative flex h-11 w-[176px] items-center rounded-full bg-ink-100 p-1 text-[13px] font-semibold">
        <motion.span layout className={`absolute h-9 w-[84px] rounded-full ${ai ? "left-1 bg-brand-500" : "left-[88px] bg-ink-950"}`} transition={{ type: "spring", stiffness: 420, damping: 32 }} />
        <span className={`relative z-10 flex-1 text-center ${ai ? "text-onbrand" : "text-ink-500"}`}>AI replies</span>
        <span className={`relative z-10 flex-1 text-center ${ai ? "text-ink-500" : "text-white"}`}>You reply</span>
      </div>
    </div>
  );
}
function TrainLoop() {
  return (
    <div className="mt-5">
      <div className="flex justify-between text-[12px] font-medium text-ink-500">
        <span>Your AI knows</span>
        <span className="text-brand-600">92%</span>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink-100">
        <motion.div className="h-full rounded-full bg-brand-500" initial={{ width: "8%" }} whileInView={{ width: "92%" }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} />
      </div>
    </div>
  );
}

export function Bento() {
  return (
    <section id="features" className="scroll-mt-20 py-24 sm:py-32">
      <div className={WRAP}>
        <Reveal className="max-w-2xl">
          <Kicker>Product</Kicker>
          <Title>Everything your front desk does on messages. Done by AI.</Title>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-600">One place for every booking site, and an assistant that knows your hotel as well as your best receptionist.</p>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <Spot className="h-full">
              <CardHead Icon={Bot} title="AI replies inside every inbox" body="Guests write on Booking.com, Airbnb, Trip.com or Expedia. Your AI answers right there, with your real rooms, prices and rules." />
              <BubblesLoop />
            </Spot>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.05}>
            <Spot className="h-full">
              <CardHead Icon={RefreshCw} title="Channel sync" body="Sold on one site, closed on all the others. No double bookings." />
              <SyncLoop />
            </Spot>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.05}>
            <Spot className="h-full">
              <CardHead Icon={Languages} title="Every language" body="Replies in the guest's own language, automatically." />
              <LanguageLoop />
            </Spot>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.1}>
            <Spot className="h-full">
              <CardHead Icon={CalendarDays} title="One calendar" body="Every booking from every site, on one live calendar." />
              <CalendarLoop />
            </Spot>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.15}>
            <Spot className="h-full">
              <CardHead Icon={Hand} title="You stay in control" body="Take over any conversation in one tap. The AI hands off anything unusual." />
              <HandoffLoop />
            </Spot>
          </Reveal>
          <Reveal className="md:col-span-6" delay={0.1}>
            <Spot className="grid items-center gap-6 md:grid-cols-2">
              <CardHead Icon={GraduationCap} title="Trained in minutes" body="Answer a short list of questions about your hotel in your own words. Botlify does the rest, and tells you what's still missing." />
              <TrainLoop />
            </Spot>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── How it works (progress line drawn by scroll) ────────────────────── */
const STEPS = [
  ["Pick your plan", "Choose Starter, Pro or Business by your number of rooms. 3-day free trial."],
  ["Set up your hotel", "Rooms, prices and photos, or import them from a site you're already on."],
  ["Connect your booking sites", "Enter your hotel ID for Booking.com, Airbnb, Trip.com or Expedia and approve the connection. Botlify does the rest."],
  ["Let the AI answer", "Teach it about your hotel in a few minutes. From then on, every guest gets an answer in seconds."],
];
export function HowItWorks() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="how" className="scroll-mt-20 bg-offwhite py-24 sm:py-32">
      <div className={`${WRAP} grid gap-14 lg:grid-cols-[1fr_1.2fr]`}>
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Kicker>How it works</Kicker>
          <Title>Live in about ten minutes.</Title>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-600">No IT team, no contracts. If you can fill in a form, you can run Botlify.</p>
        </Reveal>
        <div ref={ref} className="relative pl-12">
          <div aria-hidden className="absolute bottom-2 left-[15px] top-2 w-[2px] rounded-full bg-ink-200" />
          <motion.div aria-hidden style={{ scaleY }} className="absolute bottom-2 left-[15px] top-2 w-[2px] origin-top rounded-full bg-brand-500" />
          <ol className="space-y-12">
            {STEPS.map(([t, b], i) => (
              <Reveal key={t} delay={0.05}>
                <li className="relative">
                  <span className="absolute -left-12 grid h-8 w-8 place-items-center rounded-full border-2 border-brand-500 bg-white text-[13px] font-bold text-brand-600">{i + 1}</span>
                  <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-ink-950">{t}</h3>
                  <p className="mt-2 max-w-lg text-[16px] leading-relaxed text-ink-600">{b}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ── AI demo (the one near-black band) ───────────────────────────────── */
const QA = [
  ["Is breakfast included?", "Yes! Breakfast is included in every room, served from 7 to 10:30am by the pool."],
  ["Can you arrange a birthday cake?", "Of course. Tell us the date and the name, and we'll have a cake waiting in your room."],
  ["How far is the beach?", "About a 5-minute walk. We'll give you a map and beach towels at check-in."],
  ["Can I pay at the hotel?", "Yes, you can pay at the property when you arrive, by card or cash."],
];
export function AiDemo() {
  const [q, setQ] = useState(0);
  const [typed, setTyped] = useState("");
  const reduce = useReducedMotion();
  useEffect(() => {
    const full = QA[q][1];
    if (reduce) return setTyped(full);
    setTyped("");
    let i = 0;
    const t = setInterval(() => {
      i += 2;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(t);
    }, 20);
    return () => clearInterval(t);
  }, [q, reduce]);
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 text-white sm:py-32">
      <div aria-hidden className="absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.28),transparent)]" />
      <div className={`${WRAP} relative grid items-center gap-14 lg:grid-cols-2`}>
        <Reveal>
          <Kicker dark>Try it</Kicker>
          <Title dark>Ask it what your guests ask you.</Title>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/65">Tap a question. This is the kind of answer your guests get in seconds, written from your hotel's own details.</p>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Guest questions">
            {QA.map(([question], i) => (
              <button
                key={question}
                type="button"
                onClick={() => setQ(i)}
                className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium transition-[transform,background-color,border-color] duration-200 active:scale-[0.98] ${
                  q === i ? "border-brand-500 bg-brand-500 text-onbrand" : "border-white/20 text-white/80 hover:border-white/50 hover:text-white"
                }`}
              >
                {question}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6" aria-live="polite">
            <div className="flex items-center gap-2 text-[13px] text-white/60">
              <OtaLogo channelKey="airbnb" size={22} /> Airbnb · Guest
            </div>
            <div className="mt-4 max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-[15px]">{QA[q][0]}</div>
            <div className="ml-auto mt-3 max-w-[85%] rounded-2xl rounded-br-md bg-brand-500 px-4 py-3 text-[15px] font-medium text-onbrand">
              {typed}
              {typed.length < QA[q][1].length && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-ink-950" />}
            </div>
            <div className="mt-3 flex items-center justify-end gap-1.5 text-[12px] font-semibold text-brand-400">
              <Sparkles className="h-3.5 w-3.5" /> Written by Botlify AI
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Facts (number tickers) ──────────────────────────────────────────── */
function Ticker({ to, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.2, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {v}
      {suffix}
    </span>
  );
}
export function Facts() {
  const facts = [
    [<Ticker key="a" to={4} />, "booking sites on one calendar"],
    [<Ticker key="b" to={24} suffix="/7" />, "AI replies, every day of the year"],
    [<Ticker key="c" to={3} suffix="-day" />, "free trial on every plan"],
    [<Ticker key="d" to={0} prefix="$" />, "booking fees, ever"],
  ];
  return (
    <section className="py-20">
      <div className={`${WRAP} grid grid-cols-2 gap-6 lg:grid-cols-4`}>
        {facts.map(([n, l], i) => (
          <Reveal key={i} delay={i * 0.05} className="border-l-2 border-brand-500 pl-5">
            <div className="text-[48px] font-semibold leading-none tracking-[-0.05em] text-ink-950">{n}</div>
            <p className="mt-2 text-[15px] text-ink-600">{l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Pricing ─────────────────────────────────────────────────────────── */
function Price({ value }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    if (reduce) return setV(value);
    const c = animate(prev.current, value, { duration: 0.45, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    prev.current = value;
    return () => c.stop();
  }, [value, reduce]);
  return <span className="tabular-nums">${v.toLocaleString("en-US")}</span>;
}
export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="scroll-mt-20 bg-offwhite py-24 sm:py-32">
      <div className={WRAP}>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker>Pricing</Kicker>
          <Title>Three plans. No booking fees.</Title>
          <p className="mt-4 text-[17px] text-ink-600">Pick by the number of rooms. Every plan includes channel sync and AI guest messaging.</p>
        </Reveal>
        <div className="mt-10 flex justify-center">
          <div role="radiogroup" aria-label="Billing period" className="relative inline-flex rounded-full border border-ink-200 bg-white p-1">
            {[
              [false, "Monthly"],
              [true, "Yearly · 2 months free"],
            ].map(([v, l]) => (
              <button
                key={l}
                type="button"
                role="radio"
                aria-checked={yearly === v}
                onClick={() => setYearly(v)}
                className={`relative h-10 rounded-full px-5 text-[14px] font-semibold transition-colors ${yearly === v ? "text-onbrand" : "text-ink-600 hover:text-ink-950"}`}
              >
                {yearly === v && <motion.span layoutId="price-pill" className="absolute inset-0 rounded-full bg-brand-500" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{l}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
          {FALLBACK_PLANS.map((p, i) => {
            const featured = p.recommended;
            const card = (
              <div className={`relative flex h-full flex-col rounded-2xl bg-white p-7 ${featured ? "" : "border border-ink-200"}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-[18px] font-semibold text-ink-950">{p.name}</h3>
                  {featured && <span className="rounded-full bg-brand-500 px-2.5 py-1 text-[11px] font-bold text-onbrand">Most popular</span>}
                </div>
                <p className="mt-1 text-[14px] text-ink-500">{p.tagline}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-[48px] font-semibold tracking-[-0.05em] text-ink-950">
                    <Price value={yearly ? p.annualPrice : p.monthlyPrice} />
                  </span>
                  <span className="text-[15px] text-ink-500">/{yearly ? "year" : "month"}</span>
                </div>
                <p className="mt-1 text-[13px] font-semibold text-brand-600">{p.roomsLabel}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-[14px] text-ink-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.5} /> {h}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/register?plan=${p.key}&cycle=${yearly ? "annual" : "monthly"}`}
                  className={`mt-7 inline-flex h-11 items-center justify-center rounded-[10px] text-[15px] font-semibold transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                    featured ? "bg-brand-500 text-onbrand hover:bg-brand-400" : "border border-ink-200 text-ink-950 hover:border-ink-400"
                  }`}
                >
                  Start 3-day free trial
                </Link>
              </div>
            );
            return (
              <Reveal key={p.key} delay={i * 0.06}>
                {featured ? (
                  <div className="relative h-full overflow-hidden rounded-2xl p-[1.5px] shadow-[0_30px_60px_-30px_rgba(255,90,31,0.55)]">
                    <motion.div
                      aria-hidden
                      className="absolute inset-[-60%] bg-[conic-gradient(from_0deg,#FF5A1F,#FFA040,#FFE6D5,#FF5A1F,#C44012,#FF5A1F)] motion-reduce:hidden"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                    />
                    <div className="relative h-full">{card}</div>
                  </div>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 text-center text-[14px] text-ink-600">
          Starter needs a 3rd channel? Add one for $10/month. 60+ rooms or several properties?{" "}
          <a href="mailto:contactus@botlify.site" className="font-semibold text-brand-600 underline-offset-4 hover:underline">
            Contact us
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────────────── */
const FAQS = [
  ["Which booking sites does Botlify connect?", "Booking.com, Airbnb, Trip.com and Expedia. Rooms, rates and availability stay in sync, and your AI answers guests inside each site's inbox."],
  ["Does Botlify take a cut of my bookings?", "No. You pay a flat monthly plan: Starter $49, Pro $89 or Business $139. The booking sites charge their own commission as usual, and Botlify adds nothing on top."],
  ["Will the AI say something wrong?", "It only answers from what you've taught it about your hotel. Anything it isn't sure about is handed to you, and you can take over any conversation in one tap."],
  ["How long does connecting a booking site take?", "Entering your hotel ID takes a minute. The booking site then asks you to approve the connection in its extranet, and Botlify finishes the rest automatically, usually within a day."],
  ["What languages does it speak?", "Every major language. It replies in the language the guest writes in."],
  ["What happens after the free trial?", "Your card is charged for the plan you picked. Cancel any time before the 3 days end and you pay nothing."],
];
export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="scroll-mt-20 py-24 sm:py-32">
      <div className={`${WRAP} grid gap-12 lg:grid-cols-[1fr_1.4fr]`}>
        <Reveal>
          <Kicker>FAQ</Kicker>
          <Title>Questions hoteliers ask.</Title>
          <p className="mt-4 text-[17px] text-ink-600">
            Something else?{" "}
            <Link to="/contact" className="font-semibold text-brand-600 hover:underline">
              Talk to us
            </Link>
            .
          </p>
        </Reveal>
        <div className="divide-y divide-ink-200 border-y border-ink-200">
          {FAQS.map(([q, a], i) => {
            const on = open === i;
            return (
              <div key={q}>
                <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold text-ink-950">
                  {q}
                  <motion.span animate={{ rotate: on ? 180 : 0 }} transition={{ duration: 0.25 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-100">
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: EASE }} className="overflow-hidden">
                      <p className="pb-5 pr-12 text-[16px] leading-relaxed text-ink-600">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Sync beams: four sites → Botlify core → guests answered ───────────── */
const BEAM_SITES = [
  ["booking", "Booking.com", 40],
  ["airbnb", "Airbnb", 120],
  ["trip", "Trip.com", 200],
  ["expedia", "Expedia", 280],
];
export function SyncBeams() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,10,10,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
      <div className={WRAP}>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker>One connection</Kicker>
          <Title>Every booking site flows into one brain.</Title>
          <p className="mt-4 text-[17px] text-ink-600">Reservations, availability and guest messages from all four sites meet in Botlify. The AI answers, the calendar updates, everything stays in sync.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-14 max-w-4xl">
            <svg viewBox="0 0 800 320" className="h-auto w-full" aria-hidden>
              <defs>
                <linearGradient id="beam" x1="0" x2="1">
                  <stop offset="0" stopColor="#FF5A1F" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#FF5A1F" />
                  <stop offset="1" stopColor="#FFB547" stopOpacity="0" />
                </linearGradient>
              </defs>
              {BEAM_SITES.map(([k, , y]) => (
                <g key={k}>
                  <path d={`M150 ${y} C 280 ${y}, 290 160, 400 160`} stroke="rgba(10,10,10,0.1)" strokeWidth="2" fill="none" />
                  <motion.path
                    d={`M150 ${y} C 280 ${y}, 290 160, 400 160`}
                    stroke="url(#beam)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="60 400"
                    initial={{ strokeDashoffset: 460 }}
                    animate={reduce ? undefined : { strokeDashoffset: [460, 0] }}
                    transition={{ repeat: Infinity, duration: 2.4, delay: (y / 80) * 0.35, ease: "linear" }}
                  />
                </g>
              ))}
              <path d="M400 160 L 650 160" stroke="rgba(10,10,10,0.1)" strokeWidth="2" />
              <motion.path d="M400 160 L 650 160" stroke="url(#beam)" strokeWidth="3" strokeLinecap="round" strokeDasharray="60 300" initial={{ strokeDashoffset: 360 }} animate={reduce ? undefined : { strokeDashoffset: [360, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }} />
            </svg>
            {BEAM_SITES.map(([k, n, y]) => (
              <div key={k} className="absolute left-0 flex -translate-y-1/2 items-center gap-2.5 rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13px] font-semibold text-ink-900 shadow-sm" style={{ top: `${(y / 320) * 100}%` }}>
                <OtaLogo channelKey={k} size={26} />
                <span className="max-sm:hidden">{n}</span>
              </div>
            ))}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-[22px] bg-brand-500/30 motion-reduce:hidden" />
              <div className="grid h-20 w-20 place-items-center rounded-[22px] bg-ink-950 shadow-[0_20px_50px_-15px_rgba(255,90,31,0.8)] ring-1 ring-white/10 sm:h-24 sm:w-24">
                <BotlifyMark size={52} />
              </div>
            </div>
            <div className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[13px] font-semibold text-emerald-800 shadow-sm">
              <Check className="h-4 w-4" /> <span className="max-sm:hidden">Guest answered</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Final CTA (the second near-black band) ──────────────────────────── */
export function FinalCTA() {
  return (
    <section className="px-4 pb-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-ink-950 px-8 py-20 text-center sm:px-16">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_100%,black,transparent)]" />
          <div aria-hidden className="absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.45),transparent)]" />
          <div className="relative mx-auto mb-8 w-fit">
            <BotlifyMark size={64} className="drop-shadow-[0_16px_40px_rgba(255,90,31,0.7)]" />
          </div>
          <h2 className="relative mx-auto max-w-3xl text-[38px] font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-[60px]">
            Give every guest an instant answer. <span className="text-brand-400">Starting tonight.</span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-[17px] text-white/65">Live in about ten minutes. 3-day free trial. No booking fees.</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="group inline-flex h-12 items-center gap-2 rounded-[10px] bg-brand-500 px-6 text-[15px] font-semibold text-onbrand shadow-[0_14px_34px_-10px_rgba(255,90,31,0.95)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]">
              Start free trial <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/contact" className="inline-flex h-12 items-center rounded-[10px] border border-white/20 px-6 text-[15px] font-semibold text-white transition-[transform,border-color] hover:-translate-y-0.5 hover:border-white/50 active:scale-[0.98]">
              Book a demo
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
