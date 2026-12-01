/**
 * /guide — "How Botlify works" for hotels.
 *
 * A written, scannable guide to Botlify, the AI channel manager for hotels:
 * getting started, connecting Booking.com / Airbnb / Trip.com / Expedia,
 * getting listed as a new hotel, AI guest messaging, training the AI, the
 * calendar, team access, pricing and a FAQ.
 *
 * Rendered both publicly (inside MarketingLayout) and in the dashboard
 * (/dashboard/guide), so it keeps its own max-width and never assumes a
 * surrounding shell. White-first design, sticky scroll-spy navigation.
 */
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  ChevronDown,
  CreditCard,
  GraduationCap,
  Hand,
  Languages,
  Link2,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import OtaLogo from "@/components/OtaLogo";

const SECTIONS = [
  { id: "what", label: "What Botlify does" },
  { id: "start", label: "Getting started" },
  { id: "connect", label: "Connect booking sites" },
  { id: "listed", label: "New hotels: get listed" },
  { id: "ai", label: "AI guest messaging" },
  { id: "train", label: "Train your AI" },
  { id: "calendar", label: "Calendar and bookings" },
  { id: "team", label: "Team" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, n, title, intro, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-b border-ink-200 py-14 last:border-0">
      <Reveal>
        <p className="font-mono text-[12px] font-medium text-brand-600">{String(n).padStart(2, "0")}</p>
        <h2 className="mt-2 text-[30px] font-semibold leading-[1.1] tracking-[-0.04em] text-ink-950 sm:text-[36px]">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-[16.5px] leading-relaxed text-ink-600">{intro}</p>}
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Card({ Icon, title, children }) {
  return (
    <div className="group h-full rounded-2xl border border-ink-200 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_48px_-30px_rgba(10,10,10,0.3)]">
      {Icon && (
        <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:-rotate-6">
          <Icon className="h-5 w-5" strokeWidth={1.9} />
        </span>
      )}
      <h3 className={`${Icon ? "mt-4" : ""} text-[17px] font-semibold tracking-[-0.02em] text-ink-950`}>{title}</h3>
      <div className="mt-2 text-[15px] leading-relaxed text-ink-600">{children}</div>
    </div>
  );
}

function Steps({ items }) {
  return (
    <ol className="space-y-4">
      {items.map(([t, b], i) => (
        <Reveal key={t} delay={i * 0.04}>
          <li className="flex gap-4 rounded-2xl border border-ink-200 bg-white p-5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-500 text-[13px] font-bold text-onbrand">{i + 1}</span>
            <div>
              <h3 className="text-[16px] font-semibold text-ink-950">{t}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-600">{b}</p>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

function Nav() {
  const [active, setActive] = useState(SECTIONS[0].id);
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <>
      <div className="sticky top-16 z-30 -mx-4 border-b border-ink-200 bg-white/85 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:hidden">
        <label htmlFor="guide-jump" className="sr-only">
          Jump to a section
        </label>
        <select
          id="guide-jump"
          value={active}
          onChange={(e) => {
            setActive(e.target.value);
            go(e.target.value);
          }}
          className="input font-semibold"
        >
          {SECTIONS.map((s, i) => (
            <option key={s.id} value={s.id}>
              {i + 1}. {s.label}
            </option>
          ))}
        </select>
      </div>
      <nav aria-label="Guide sections" className="sticky top-24 hidden self-start lg:block">
        <ul className="space-y-0.5">
          {SECTIONS.map((s, i) => {
            const on = active === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  className={`relative flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[14px] transition-colors ${on ? "font-semibold text-ink-950" : "text-ink-500 hover:bg-ink-100 hover:text-ink-900"}`}
                >
                  {on && <motion.span layoutId="guide-nav" className="absolute inset-0 rounded-lg bg-brand-50" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className="relative font-mono text-[11px] text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative">{s.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

const FAQS = [
  ["Does Botlify take a commission on bookings?", "No. You pay a flat monthly plan. The booking sites charge their own commission as usual, and Botlify adds nothing on top."],
  ["My Booking.com connection says it's waiting for approval.", "Booking.com needs you to approve Botlify's connectivity provider once, in your extranet under Account → Connectivity provider. Botlify finishes the rest automatically."],
  ["Will the AI answer something it doesn't know?", "No. It answers from what you've taught it. If it isn't sure, it hands the conversation to you."],
  ["Can I switch the AI off?", "Yes, any time in Settings → AI assistant, or take over a single conversation with one tap."],
  ["I have more than 60 rooms.", "Contact us at contactus@botlify.site for custom pricing."],
];

export default function GuidePage() {
  const { pathname } = useLocation();
  const inApp = pathname.startsWith("/dashboard");
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-white font-geist text-ink-950">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink-200 bg-offwhite">
        <div aria-hidden className="absolute left-1/2 top-[-260px] h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.16),transparent)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">Guide</p>
            <h1 className="mt-3 max-w-3xl text-[42px] font-semibold leading-[1] tracking-[-0.045em] sm:text-[60px]">How Botlify works, end to end.</h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-600">
              Everything a hotel needs to know: connecting your booking sites, letting the AI answer guests, and what it costs.
              Read it in about ten minutes.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {["booking", "airbnb", "trip", "expedia"].map((k) => (
                <OtaLogo key={k} channelKey={k} size={30} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[220px_1fr]">
        <div className="pt-0 lg:pt-14">
          <Nav />
        </div>
        <div className="min-w-0 pb-16">
          <Section id="what" n={1} title="What Botlify does" intro="Botlify is the AI channel manager for hotels. Two jobs, one product.">
            <div className="grid gap-4 md:grid-cols-2">
              <Reveal>
                <Card Icon={Link2} title="Channel sync">
                  Rooms, rates and availability stay in step across Booking.com, Airbnb, Trip.com and Expedia. A booking on one site
                  closes the room on all the others.
                </Card>
              </Reveal>
              <Reveal delay={0.05}>
                <Card Icon={Bot} title="AI guest messaging">
                  The AI answers guests inside each booking site's inbox, 24/7, in their language, using your hotel's real details.
                </Card>
              </Reveal>
            </div>
          </Section>

          <Section id="start" n={2} title="Getting started" intro="From sign-up to your first AI reply in about ten minutes.">
            <Steps
              items={[
                ["Pick your plan", "Starter, Pro or Business, by your number of rooms. Every plan starts with a 3-day free trial."],
                ["Set up your hotel", "Type in your rooms, prices and photos, or import them from a booking site you're already on."],
                ["Connect your booking sites", "In Settings → Channels, with your hotel ID for each site."],
                ["Train your AI", "Answer the must-have questions in Train AI, then try it in the Test tab."],
              ]}
            />
          </Section>

          <Section id="connect" n={3} title="Connect your booking sites" intro="All you need is your hotel ID for each site.">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["booking", "Booking.com", "Enter your hotel ID, then approve Botlify's connectivity provider in your extranet. Botlify maps your rooms and goes live."],
                ["airbnb", "Airbnb", "Log in to Airbnb once from the secure link to authorise the connection."],
                ["trip", "Trip.com", "Enter your hotel ID. Our team switches the connection on within a working day."],
                ["expedia", "Expedia", "Enter your hotel ID, then choose the connectivity provider in Partner Central."],
              ].map(([k, n, b], i) => (
                <Reveal key={k} delay={i * 0.04}>
                  <div className="flex h-full gap-4 rounded-2xl border border-ink-200 bg-white p-5">
                    <OtaLogo channelKey={k} size={36} />
                    <div>
                      <h3 className="text-[16px] font-semibold">{n}</h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-ink-600">{b}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-5 rounded-2xl border border-brand-200 bg-brand-50 px-5 py-4 text-[14.5px] text-ink-800">
              Starter includes 2 booking channels. Add a 3rd or 4th for $10/month each, or upgrade to Pro for all 4.
            </p>
          </Section>

          <Section id="listed" n={4} title="New hotels: get listed" intro="Never been on a booking site? Botlify helps you get onto Booking.com and Airbnb.">
            <div className="grid gap-4 md:grid-cols-3">
              <Reveal>
                <Card Icon={Rocket} title="Everything in one place">
                  Business details, rooms, facilities, policies and photos, with a readiness score for each site.
                </Card>
              </Reveal>
              <Reveal delay={0.05}>
                <Card Icon={Sparkles} title="AI writes your listing">
                  A headline, description and house rules in English and Bahasa Indonesia, from your real details.
                </Card>
              </Reveal>
              <Reveal delay={0.1}>
                <Card Icon={Hand} title="Guided or done for you">
                  Follow the step-by-step guide with copy buttons, or ask our team to set it up with you.
                </Card>
              </Reveal>
            </div>
          </Section>

          <Section id="ai" n={5} title="AI guest messaging" intro="Guests write on Booking.com, Airbnb, Trip.com or Expedia. Your AI answers right there.">
            <div className="grid gap-4 md:grid-cols-3">
              <Reveal>
                <Card Icon={Languages} title="Every language">Replies in the language the guest writes in.</Card>
              </Reveal>
              <Reveal delay={0.05}>
                <Card Icon={Bot} title="Your real details">Check-in times, parking, breakfast, rules and prices, exactly as you taught it.</Card>
              </Reveal>
              <Reveal delay={0.1}>
                <Card Icon={Hand} title="You stay in control">Anything unusual is handed to you. Take over any conversation in one tap.</Card>
              </Reveal>
            </div>
          </Section>

          <Section id="train" n={6} title="Train your AI" intro="Six simple tabs in Train AI.">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Start here", "How ready your AI is, and what to do next."],
                ["Quick questions", "One question at a time, must-haves first."],
                ["All answers", "Search, edit, add or delete any question."],
                ["Contacts", "Who the AI points guests to, and who stays private."],
                ["AI rules", "How it behaves in tricky moments."],
                ["Test", "Write like a guest and see the reply. Nothing is sent."],
              ].map(([t, b]) => (
                <div key={t} className="flex items-start gap-3 rounded-2xl border border-ink-200 bg-white p-4">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" strokeWidth={1.9} />
                  <div>
                    <p className="text-[15px] font-semibold">{t}</p>
                    <p className="text-[14px] text-ink-600">{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="calendar" n={7} title="Calendar and bookings" intro="Every reservation from every booking site, on one live calendar.">
            <div className="grid gap-4 md:grid-cols-2">
              <Reveal>
                <Card Icon={CalendarDays} title="One calendar">
                  Availability per room type, day by day. Reservations from all four sites arrive automatically.
                </Card>
              </Reveal>
              <Reveal delay={0.05}>
                <Card Icon={Check} title="No double bookings">
                  A sale anywhere closes the room everywhere, including bookings you add by hand.
                </Card>
              </Reveal>
            </div>
          </Section>

          <Section id="team" n={8} title="Team" intro="Invite staff from Settings → Team and choose what they can see.">
            <Reveal>
              <Card Icon={Users} title="Staff logins by plan">
                Starter includes 1 login, Pro 3 logins and Business unlimited logins.
              </Card>
            </Reveal>
          </Section>

          <Section id="pricing" n={9} title="Pricing" intro="Three plans. No booking fees.">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Starter", "$49", "$490/yr", "Up to 10 rooms · 2 channels · 1 login"],
                ["Pro", "$89", "$890/yr", "Up to 30 rooms · all 4 channels · 3 logins · setup call"],
                ["Business", "$139", "$1,390/yr", "Up to 60 rooms · all 4 channels · unlimited logins · done-for-you setup"],
              ].map(([n, m, y, d], i) => (
                <Reveal key={n} delay={i * 0.05}>
                  <div className={`h-full rounded-2xl border bg-white p-6 ${n === "Pro" ? "border-brand-500 shadow-[0_24px_48px_-30px_rgba(255,90,31,0.6)]" : "border-ink-200"}`}>
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-brand-600" />
                      <h3 className="text-[16px] font-semibold">{n}</h3>
                    </div>
                    <p className="mt-3 text-[34px] font-semibold tracking-[-0.04em]">
                      {m}
                      <span className="text-[15px] font-normal text-ink-500">/month</span>
                    </p>
                    <p className="text-[13px] text-ink-500">or {y} (2 months free)</p>
                    <p className="mt-3 text-[14.5px] text-ink-600">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-5 text-[14.5px] text-ink-600">
              3-day free trial on every plan (card required). Extra channel on Starter: $10/month. 60+ rooms:{" "}
              <a href="mailto:contactus@botlify.site" className="font-semibold text-brand-600 hover:underline">
                contact us
              </a>
              .
            </p>
          </Section>

          <Section id="faq" n={10} title="FAQ">
            <div className="divide-y divide-ink-200 border-y border-ink-200">
              {FAQS.map(([q, a], i) => {
                const on = openFaq === i;
                return (
                  <div key={q}>
                    <button type="button" onClick={() => setOpenFaq(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-semibold text-ink-950">
                      {q}
                      <motion.span animate={{ rotate: on ? 180 : 0 }} transition={{ duration: 0.25 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-100">
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
                          <p className="pb-5 pr-10 text-[15px] leading-relaxed text-ink-600">{a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Section>

          {!inApp && (
            <Reveal>
              <div className="relative mt-4 overflow-hidden rounded-3xl bg-ink-950 px-8 py-12 text-white">
                <div aria-hidden className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.35),transparent)]" />
                <h2 className="relative text-[28px] font-semibold tracking-[-0.04em]">Ready to try it on your hotel?</h2>
                <p className="relative mt-2 text-white/65">3-day free trial. Live in about ten minutes.</p>
                <Link
                  to="/register"
                  className="relative mt-6 inline-flex h-12 items-center gap-2 rounded-[10px] bg-brand-500 px-6 text-[15px] font-semibold text-onbrand transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]"
                >
                  Start free trial <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </div>
  );
}
