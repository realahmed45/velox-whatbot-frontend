/**
 * Public agent program page — /agents
 * Agents bring hotels to Botlify and earn a share of each hotel payment for a
 * set number of paid months, paid monthly via Wise or bank transfer. Review
 * first: we approve applications within a day or two, then email the code.
 * Every number comes from @/config/agentProgram.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Banknote,
  Building2,
  Check,
  ClipboardList,
  FileText,
  HandCoins,
  KeyRound,
  MessageCircle,
  MessagesSquare,
  PlayCircle,
  Presentation,
  Receipt,
  Smartphone,
} from "lucide-react";
import { AGENT_MINIMUM_LABEL, AGENT_RATE_LABEL, agentProgram } from "@/config/agentProgram";

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

const { months } = agentProgram;

const STEPS = [
  { Icon: ClipboardList, title: "Apply", body: "Sign up and fill in a short application. We review it within a day or two." },
  { Icon: KeyRound, title: "Get your code", body: "Once approved, we email you a personal code and link. Hotels enter the code during setup, or sign up from your link." },
  { Icon: Building2, title: "Sign hotels", body: "Show hotels Booking.com, Airbnb, Expedia and Trip.com on one calendar, with an AI that answers their Booking.com and Airbnb guests." },
  { Icon: Banknote, title: "Get paid monthly", body: `${AGENT_RATE_LABEL} of every payment each of your hotels makes, for its first ${months} paid months, sent via Wise or bank transfer every month.` },
];

const KIT = [
  { Icon: Smartphone, title: "Demo account", body: "A live Botlify hotel you can show on your phone or laptop." },
  { Icon: PlayCircle, title: "2-minute demo video", body: "Send it before a meeting, or play it on the spot." },
  { Icon: Presentation, title: "Pitch deck", body: "Short slides that explain Botlify to a hotel owner." },
  { Icon: Receipt, title: "Pricing sheet", body: "The three plans on one page, ready to share." },
  { Icon: MessagesSquare, title: "Objection FAQ", body: "Straight answers to what hotels usually ask." },
  { Icon: MessageCircle, title: "WhatsApp line to the founder", body: "Stuck with a hotel? Message the founder directly." },
];

const PLANS = [
  { name: "Starter", price: 49 },
  { name: "Pro", price: 89 },
  { name: "Business", price: 139 },
];

const FAQ = [
  ["How much can I earn?", `${AGENT_RATE_LABEL} of every payment each of your hotels makes, for its first ${months} paid months. An annual plan pays your share of the full year at once. There's no cap on the number of hotels.`],
  ["When do I get my code?", "We review every application within a day or two. As soon as you're approved, we email your code and personal link."],
  ["How and when am I paid?", "Every month, via Wise or bank transfer, to the details in your agent dashboard."],
  ["Is there a minimum payout?", `Yes, ${AGENT_MINIMUM_LABEL}. Smaller balances roll over to the next month.`],
  ["How do hotels get linked to me?", "They enter your code during setup, or sign up from your personal link. Each hotel and its payments show in your dashboard."],
  ["What am I not allowed to do?", "No spam emails, no cold WhatsApp messages, no false claims, no discounts we haven't approved."],
  ["Can I join from any country?", "Yes. Agents can be anywhere in the world, and so can the hotels they bring."],
  ["Does it cost anything to join?", "No. There's no fee."],
];

export default function ConsultantsLandingPage() {
  const cta = "/agents/join"; // free agent signup (logged-in users join with their account)
  const [plan, setPlan] = useState(1);
  const [hotels, setHotels] = useState(10);
  const monthly = Math.round(PLANS[plan].price * agentProgram.rate * hotels * 100) / 100;

  return (
    <div className="bg-white font-geist text-ink-950">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-950/70 bg-offwhite">
        <div aria-hidden className="absolute left-1/2 top-[-260px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.18),transparent)]" />
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-700 shadow-sm">
              <HandCoins className="h-3.5 w-3.5 text-brand-600" strokeWidth={1.8} /> Botlify Agent Program
            </span>
            <h1 className="font-display mx-auto mt-6 max-w-4xl text-[44px] font-extrabold leading-[1] tracking-[-0.045em] sm:text-[68px]">
              Earn <span className="text-brand-500">{AGENT_RATE_LABEL}</span> of what every hotel you sign pays Botlify.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-600">
              For the first {months} paid months of every hotel. Visit, call or email hotels, show them their booking sites synced
              on one calendar and an AI that answers their Booking.com and Airbnb guests, and get paid every month for each one that signs up with your code.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to={cta}
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-ink-950 bg-brand-500 px-6 text-[15px] font-semibold text-onbrand shadow-[0_12px_30px_-12px_rgba(255,90,31,0.9)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]"
              >
                Become an agent — free <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/pricing" className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink-950 bg-white px-6 text-[15px] font-semibold text-ink-950 transition-transform hover:-translate-y-0.5 active:scale-[0.98]">
                See what hotels pay
              </Link>
            </div>
            <p className="mt-4 text-[14px] text-ink-600">
              Already an agent?{" "}
              <Link to="/agents/login" className="font-semibold text-brand-600 hover:underline">
                Agent sign in
              </Link>
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-ink-500">
              {["No cost to join", "Agents from any country", "Paid monthly via Wise or bank transfer", "Unlimited hotels"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-brand-600" strokeWidth={2.5} /> {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">How it works</p>
          <h2 className="font-display mt-3 text-[34px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[46px]">Four steps to your first payout.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="group h-full rounded-[20px] border border-ink-950 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_48px_-30px_rgba(10,10,10,0.3)]">
                <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:-rotate-6">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-400">Step {i + 1}</p>
                <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What you get */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24">
        <Reveal className="max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">What you get</p>
          <h2 className="font-display mt-3 text-[34px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[46px]">Everything you need to sell it.</h2>
        </Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {KIT.map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.04}>
              <div className="flex h-full gap-4 rounded-[18px] border border-ink-950 bg-white p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-brand-500 text-onbrand">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em]">{title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-600">{body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Earnings calculator */}
      <section className="border-y border-ink-950/70 bg-offwhite py-20 sm:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
          <Reveal>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">Your earnings</p>
            <h2 className="font-display mt-3 text-[34px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[42px]">Work it out yourself.</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-600">
              Hotels pay Botlify a flat monthly plan: Starter $49, Pro $89 or Business $139. You earn {AGENT_RATE_LABEL} of it, for
              each hotel's first {months} paid months. Pick a plan and a number of hotels.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-[20px] border border-ink-950 bg-white p-6 shadow-[0_24px_48px_-32px_rgba(10,10,10,0.3)]">
              <div className="flex gap-2" role="radiogroup" aria-label="Hotel plan">
                {PLANS.map((p, i) => (
                  <button
                    key={p.name}
                    type="button"
                    role="radio"
                    aria-checked={plan === i}
                    onClick={() => setPlan(i)}
                    className={`min-h-[44px] flex-1 rounded-[10px] border text-[14px] font-semibold transition-colors ${
                      plan === i ? "border-brand-500 bg-brand-500 text-onbrand" : "border-ink-200 text-ink-700 hover:border-ink-400"
                    }`}
                  >
                    {p.name} · ${p.price}
                  </button>
                ))}
              </div>
              <label className="mt-6 block text-[14px] font-medium text-ink-700" htmlFor="hotels">
                Hotels signed: <b className="text-ink-950">{hotels}</b>
              </label>
              <input id="hotels" type="range" min={1} max={50} value={hotels} onChange={(e) => setHotels(Number(e.target.value))} className="mt-2 w-full accent-[#FF5A1F]" />
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-ink-950/70 pt-5">
                <div>
                  <p className="text-[13px] text-ink-500">Per month</p>
                  <p className="text-[32px] font-semibold tracking-[-0.04em] tabular-nums">${monthly.toLocaleString("en-US", { maximumFractionDigits: 2 })}</p>
                </div>
                <div>
                  <p className="text-[13px] text-ink-500">Over {months} months</p>
                  <p className="text-[32px] font-semibold tracking-[-0.04em] text-brand-600 tabular-nums">
                    ${(monthly * months).toLocaleString("en-US", { maximumFractionDigits: 0 })}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-[12px] text-ink-500">
                An example based on monthly plans. Your dashboard shows your real earnings. Payouts start at {AGENT_MINIMUM_LABEL}.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <Reveal>
          <h2 className="font-display text-[30px] font-extrabold tracking-[-0.04em]">Questions</h2>
          <div className="mt-6 divide-y divide-ink-950/70 border-y border-ink-950/70">
            {FAQ.map(([q, a]) => (
              <div key={q} className="py-5">
                <h3 className="text-[16px] font-semibold">{q}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-600">{a}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 inline-flex items-center gap-2 text-[14px] text-ink-600">
            <FileText className="h-4 w-4 text-brand-600" /> The full rules are in the{" "}
            <Link to="/agents/terms" className="font-semibold text-brand-600 hover:underline">
              Agent Terms
            </Link>
            .
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-ink-950 bg-brand-500 shadow-[10px_10px_0_0_rgb(var(--ink-950))] px-8 py-14 text-center text-ink-950">
            <h2 className="font-display relative text-[30px] font-extrabold tracking-[-0.04em] sm:text-[38px]">Start earning this month.</h2>
            <p className="relative mt-2 text-ink-950/75">No cost to join. We review applications within a day or two.</p>
            <Link
              to={cta}
              className="relative mt-7 inline-flex h-12 items-center gap-2 rounded-full border border-ink-950 bg-ink-950 px-6 text-[15px] font-semibold text-white transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-ink-800 active:scale-[0.98]"
            >
              Become an agent — free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
