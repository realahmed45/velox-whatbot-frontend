/**
 * Homepage sections (owner's design, Dec 2026): orange marquee → the key rack
 * (features as hanging key tags) → how it works (check-in ticket stubs, peach)
 * → try it (chat demo) → pricing (room keys, shared PlanGrid) → FAQ → final
 * CTA with the "do not disturb" door hanger.
 * Motion: tags swing and lift off the rack on hover, fade-up reveals once,
 * typing replies. Everything respects prefers-reduced-motion.
 */
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AGENT_RATE_LABEL, agentProgram } from "@/config/agentProgram";
import { ArrowRight, Plus } from "lucide-react";
import PlanGrid from "@/components/billing/PlanGrid";
import { useAuthStore } from "@/store/authStore";

const WRAP = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
const EASE = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, className = "", y = 18 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}
const Kicker = ({ children, className = "" }) => <p className={`text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-600 ${className}`}>{children}</p>;
const Title = ({ children, className = "" }) => (
  <h2 className={`mt-3 font-display text-[40px] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink-950 sm:text-[60px] ${className}`}>{children}</h2>
);

/* ── Orange marquee ──────────────────────────────────────────────────── */
const WORDS = ["Booking.com", "Airbnb", "Trip.com", "Expedia", "No booking fees", "Every language", "Live in 10 minutes"];
export function ChannelMarquee() {
  const row = (hidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {WORDS.map((w) => (
        <span key={w} className="flex items-center whitespace-nowrap font-display text-[26px] font-extrabold tracking-[-0.03em] text-ink-950 sm:text-[30px]">
          <span className="px-8">{w}</span>
          <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden>
            <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="Booking.com, Airbnb, Trip.com, Expedia — no booking fees, every language" className="overflow-hidden border-y border-ink-950 bg-brand-500 py-4">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}

/* ── The key rack ────────────────────────────────────────────────────── */
const TAGS = [
  { n: "01", t: "AI replies inside the inbox", b: "Guests write on Booking.com or Airbnb. Your AI answers right there, with your real rooms, prices and rules. Expedia and Trip.com replies are coming soon.", c: "bg-brand-500 text-ink-950", r: -4 },
  { n: "02", t: "Channel sync", b: "Sold on one site, closed on all the others. No double bookings, ever.", c: "bg-white text-ink-950", r: 2 },
  { n: "03", t: "Every language", b: "Hallo, Bonjour, Ciao, 你好. Replies in the guest's own language, automatically.", c: "bg-peach text-ink-950", r: -1 },
  { n: "04", t: "One calendar", b: "Every booking from every site, on one live calendar.", c: "bg-white text-ink-950", r: 3 },
  { n: "05", t: "You stay in control", b: "Take over any conversation in one tap. The AI hands off anything unusual.", c: "bg-ink-950 text-white", r: -2 },
];
function KeyTag({ tag, i }) {
  const reduce = useReducedMotion();
  const dark = tag.c.includes("text-white");
  const orange = tag.c.includes("brand-500");
  return (
    <motion.div
      className="flex flex-col items-center"
      initial={reduce ? false : { opacity: 0, y: -24, rotate: tag.r * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tag.r }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: i * 0.08, type: "spring", stiffness: 120, damping: 9 }}
      whileHover={reduce ? undefined : { y: -16, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 16 } }}
      style={{ transformOrigin: "50% 0%" }}
    >
      <span aria-hidden className="h-9 w-px bg-ink-950 max-lg:hidden" />
      <article className={`relative w-full rounded-b-[80px] rounded-t-[22px] border border-ink-950 px-6 pb-12 pt-14 lg:min-h-[330px] ${tag.c}`}>
        <span aria-hidden className={`absolute left-1/2 top-5 h-6 w-6 -translate-x-1/2 rounded-full border border-ink-950 ${dark ? "bg-white" : "bg-cream"}`} />
        <p className={`text-[12px] font-bold tracking-[0.16em] ${dark ? "text-brand-400" : orange ? "text-ink-950" : "text-brand-600"}`}>NO. {tag.n}</p>
        <h3 className="mt-2.5 font-display text-[25px] font-extrabold leading-[1] tracking-[-0.04em]">{tag.t}</h3>
        <p className={`mt-3 text-[14.5px] leading-relaxed ${dark ? "text-white/75" : "text-ink-800"}`}>{tag.b}</p>
      </article>
    </motion.div>
  );
}
export function KeyRack() {
  return (
    <section id="features" className="scroll-mt-20 bg-cream py-24 sm:py-32">
      <div className={WRAP}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Kicker>The key rack</Kicker>
          <Title>Everything your front desk does on messages. Done by AI.</Title>
        </Reveal>
        <div className="relative mt-16">
          <div aria-hidden className="absolute -top-px left-[2%] right-[2%] h-2.5 rounded-full bg-ink-950 max-lg:hidden" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3 lg:px-[3%] lg:pt-1">
            {TAGS.map((t, i) => (
              <KeyTag key={t.n} tag={t} i={i} />
            ))}
          </div>
        </div>
        <p className="mt-10 text-center text-[14px] text-ink-500 max-lg:hidden">Hover a key to take it off the rack.</p>
      </div>
    </section>
  );
}

/* ── How it works: check-in ticket stubs ─────────────────────────────── */
const STEPS = [
  ["Pick your plan", "Starter, Pro or Business, by your number of rooms. 3-day free trial.", "bg-brand-500 text-ink-950"],
  ["Set up your hotel", "Rooms, prices and photos, or import them from a site you're already on.", "bg-peach text-ink-950"],
  ["Connect your booking sites", "Enter your hotel ID for each site and approve the connection. Botlify does the rest.", "bg-peach text-ink-950"],
  ["Let the AI answer", "Teach it about your hotel in a few minutes. Then every guest gets an answer in seconds.", "bg-ink-950 text-brand-500"],
];
export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 border-y border-ink-950/10 bg-offwhite py-24 sm:py-28">
      <div className={WRAP}>
        <Reveal className="max-w-3xl">
          <Kicker>How it works</Kicker>
          <Title>Check in to Botlify in about ten minutes.</Title>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, b, stub], i) => (
            <Reveal key={t} delay={i * 0.07}>
              <article className="flex h-full overflow-hidden rounded-[20px] border border-ink-950 bg-white transition-transform duration-300 hover:-translate-y-1">
                <div className={`flex w-[76px] shrink-0 flex-col items-center justify-center border-r border-dashed border-ink-950 ${stub}`}>
                  <span className={`text-[11px] font-bold tracking-[0.16em] ${stub.includes("text-brand-500") ? "text-white" : ""}`}>STEP</span>
                  <span className="mt-1 font-display text-[34px] font-extrabold leading-none">{i + 1}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-[18px] font-semibold leading-tight tracking-[-0.01em] text-ink-950">{t}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">{b}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Try it ──────────────────────────────────────────────────────────── */
const QA = [
  ["Is breakfast included?", "Yes! Breakfast is included with every room, served 7:30–10:30 on our terrace."],
  ["Can you arrange a birthday cake?", "Of course. Tell us the date and the name, and a cake will be waiting in your room."],
  ["How far is the beach?", "About a 5-minute walk. We'll give you a map and beach towels at check-in."],
  ["Can I pay at the hotel?", "Yes, you can pay when you arrive, by card or cash."],
];
export function AiDemo() {
  const [q, setQ] = useState(0);
  const [typed, setTyped] = useState("");
  const reduce = useReducedMotion();
  useEffect(() => {
    const full = QA[q][1];
    if (reduce) {
      setTyped(full);
      return undefined;
    }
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
    <section id="try" className="scroll-mt-20 bg-cream py-24 sm:py-32">
      <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-2`}>
        <Reveal>
          <Kicker>Try it</Kicker>
          <Title>Ask it what your guests ask you.</Title>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-600">Tap a question. This is the kind of answer your guests get in seconds, written from your hotel's own details.</p>
          <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Guest questions">
            {QA.map(([question], i) => (
              <button
                key={question}
                type="button"
                onClick={() => setQ(i)}
                className={`min-h-[44px] rounded-full border border-ink-950 px-5 text-[15px] font-medium transition-[transform,background-color] duration-200 active:scale-[0.98] ${q === i ? "bg-brand-500 text-onbrand" : "bg-white text-ink-950 hover:bg-peach"}`}
              >
                {question}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mr-3 rounded-[24px] border border-ink-950 bg-white p-6 shadow-[12px_12px_0_0_rgb(var(--brand-500))] sm:p-7" aria-live="polite">
            <div className="flex items-center justify-between text-[13px] text-ink-500">
              <span>Airbnb · Guest</span>
              <span>Demo hotel</span>
            </div>
            <AnimatePresence mode="popLayout">
              <motion.div key={q} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="ml-auto mt-5 w-fit max-w-[85%] rounded-2xl bg-ink-100 px-4 py-2.5 text-[15px] text-ink-950">
                {QA[q][0]}
              </motion.div>
            </AnimatePresence>
            <div className="mt-4 max-w-[90%] rounded-2xl bg-brand-500 px-4 py-3.5 text-[15px] font-medium leading-relaxed text-onbrand">
              {typed}
              {typed.length < QA[q][1].length && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-ink-950" />}
            </div>
            <p className="mt-4 text-[12.5px] text-ink-500">Written by Botlify AI · in 4 seconds</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Pricing (room keys) ─────────────────────────────────────────────── */
export function Pricing() {
  const navigate = useNavigate();
  const isAuthed = !!useAuthStore((s) => s.token);
  return (
    <section id="pricing" className="scroll-mt-20 bg-cream pb-24 sm:pb-32">
      <div className={WRAP}>
        <Reveal>
          <Kicker>Pricing</Kicker>
          <Title>Pick your room key.</Title>
          <p className="mt-4 max-w-2xl text-[17px] text-ink-600">Three plans by number of rooms. Channel sync and AI messaging in every one. No booking fees, ever.</p>
        </Reveal>
        <div className="mt-10">
          <PlanGrid onPick={(p, cycle) => navigate(isAuthed ? "/dashboard/settings?tab=billing" : `/register?plan=${p.key}&cycle=${cycle}`)} />
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────────────── */
const FAQS = [
  ["Which booking sites does Botlify connect?", "Booking.com, Airbnb, Expedia, Trip.com, Agoda and Hostelworld. Rooms, rates, availability and bookings stay in sync on every site you connect, so a room is never sold twice."],
  ["Which booking sites does the AI reply on?", "Booking.com and Airbnb today. Expedia and Trip.com sync your rooms, rates and bookings now; AI replies there are coming."],
  ["Does Botlify take a cut of my bookings?", "No. You pay a flat plan: Starter $49, Pro $89 or Business $139 a month. The booking sites charge their own commission as usual; Botlify adds nothing on top."],
  ["Will the AI say something wrong?", "It only answers from what you've taught it about your hotel. Anything it isn't sure about is handed to you, and you can take over any conversation in one tap."],
  ["How long does connecting a booking site take?", "Entering your hotel ID takes a minute. The site asks you to approve the connection in its extranet, and Botlify finishes the rest automatically, usually within a day."],
  ["What happens after the free trial?", "Your card is charged for the plan you picked. Cancel any time in the first 3 days and you pay nothing."],
];
export function FAQ() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="faq" className="scroll-mt-20 bg-cream py-20">
      <div className={`${WRAP} grid gap-10 lg:grid-cols-[0.8fr_1.4fr]`}>
        <Reveal>
          <Kicker>FAQ</Kicker>
          <Title className="sm:text-[52px]">Questions hoteliers ask.</Title>
          <p className="mt-4 text-[16px] text-ink-600">
            Something else?{" "}
            <Link to="/contact" className="font-semibold text-brand-600 hover:underline">
              Talk to us
            </Link>
            .
          </p>
        </Reveal>
        <div className="border-t border-ink-950/80">
          {FAQS.map(([q, a], i) => {
            const on = open === i;
            return (
              <div key={q} className="border-b border-ink-950/80">
                <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex min-h-[64px] w-full items-center justify-between gap-6 py-4 text-left text-[17px] font-semibold text-ink-950">
                  {q}
                  <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.2 }} className="shrink-0 text-brand-600">
                    <Plus className="h-5 w-5" strokeWidth={2.4} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.26, ease: EASE }} className="overflow-hidden">
                      <p className="pb-5 pr-10 text-[16px] leading-relaxed text-ink-600">{a}</p>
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

/* ── Final CTA with the door hanger ──────────────────────────────────── */
export function FinalCTA() {
  const reduce = useReducedMotion();
  return (
    <section className="overflow-hidden bg-cream pb-24 pt-10 sm:pb-32">
      <div className={`${WRAP} grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]`}>
        <Reveal>
          <h2 className="font-display text-[48px] font-extrabold leading-[0.92] tracking-[-0.055em] text-ink-950 sm:text-[76px]">
            Give every guest an instant answer. <span className="text-brand-500">Starting tonight.</span>
          </h2>
          <p className="mt-6 text-[18px] text-ink-600">Live in about ten minutes. 3-day free trial. No booking fees.</p>
          <p className="mt-6 text-[15px] text-ink-600">
            Sell to hotels?{" "}
            <Link to="/agents" className="font-semibold text-brand-600 hover:underline">
              Earn {AGENT_RATE_LABEL} of every hotel's payments for {agentProgram.months} paid months as a Botlify agent →
            </Link>
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex justify-center">
          <motion.div
            className="relative w-full max-w-[340px] origin-top"
            initial={reduce ? false : { rotate: -8 }}
            whileInView={{ rotate: -4 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 60, damping: 6 }}
            whileHover={reduce ? undefined : { rotate: 0, transition: { type: "spring", stiffness: 200, damping: 12 } }}
          >
            <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.22),transparent)]" />
            <div className="rounded-[34px] border border-ink-950 bg-brand-500 px-8 pb-8 pt-10 text-center">
              <div aria-hidden className="mx-auto h-28 w-28 rounded-full border border-ink-950 bg-cream" />
              <div aria-hidden className="mx-auto -mt-1 h-6 w-4 border-x border-b border-ink-950 bg-cream" />
              <p className="mt-6 text-[11px] font-bold tracking-[0.24em] text-ink-950">PLEASE DO NOT DISTURB</p>
              <p className="mt-2 font-display text-[30px] font-extrabold leading-[1] tracking-[-0.04em] text-ink-950">The guests are taken care of.</p>
              <Link to="/register" className="group mt-10 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink-950 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5">
                Start 3-day free trial <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <p className="mt-3 font-display text-[13px] font-extrabold text-ink-950">— botlify.</p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
