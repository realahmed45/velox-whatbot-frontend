/**
 * Help center — quick-start cards that link into the docs, topic lists, and
 * a contact band. White-first design, rendered inside MarketingLayout.
 */
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, CalendarSync, LifeBuoy, Rocket } from "lucide-react";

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

const QUICK = [
  { to: "/docs#connect", Icon: CalendarSync, title: "Connect your booking sites", body: "Link Booking.com, Airbnb, Trip.com and Expedia so rooms, rates and availability sync on one calendar." },
  { to: "/docs#train", Icon: Bot, title: "Train your AI", body: "Answer the must-have questions about your hotel so the AI can reply to guests on its own, 24/7." },
  { to: "/docs#get-listed", Icon: Rocket, title: "Get listed", body: "New to booking sites? Prepare everything Booking.com and Airbnb ask for, or have our team do it with you." },
];

const TOPICS = [
  { title: "Getting started", items: [["What is Botlify", "overview"], ["Quick start", "quickstart"], ["Plans and billing", "plans"], ["Property and rooms", "property"]] },
  { title: "Booking sites", items: [["Connecting Booking.com, Airbnb, Trip.com, Expedia", "connect"], ["Get listed (new hotels)", "get-listed"], ["Calendar and bookings", "calendar"]] },
  { title: "Your AI", items: [["Train your AI", "train"], ["Guest messages", "messages"], ["When the AI hands over to you", "messages"]] },
  { title: "Account", items: [["Team and logins", "team"], ["Billing and invoices", "plans"], ["Support", "support"]] },
];

export default function HelpPage() {
  return (
    <div className="bg-white font-geist text-ink-950">
      <section className="relative overflow-hidden border-b border-ink-200 bg-offwhite">
        <div aria-hidden className="absolute left-1/2 top-[-240px] h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.16),transparent)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-700 shadow-sm">
              <LifeBuoy className="h-3.5 w-3.5 text-brand-600" strokeWidth={1.8} /> Help center
            </span>
            <h1 className="mt-5 text-[44px] font-semibold leading-[1] tracking-[-0.045em] sm:text-[64px]">How can we help?</h1>
            <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-600">
              Guides for setting up your hotel, connecting Booking.com, Airbnb, Trip.com and Expedia, and training the AI that
              answers your guests.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">Quick start</p>
          <h2 className="mt-2 text-[30px] font-semibold tracking-[-0.04em]">Start here</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {QUICK.map(({ to, Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <Link
                to={to}
                className="group block h-full rounded-2xl border border-ink-200 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_48px_-30px_rgba(10,10,10,0.3)] active:scale-[0.99]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:-rotate-6">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-5 flex items-center gap-2 text-[18px] font-semibold tracking-[-0.02em]">
                  {title}
                  <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{body}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-ink-200 bg-white p-6">
                <h3 className="text-[16px] font-semibold">{t.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {t.items.map(([label, id]) => (
                    <li key={label}>
                      <Link to={`/docs#${id}`} className="text-[14.5px] text-ink-600 transition-colors hover:text-brand-600">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <Reveal>
          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-ink-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div aria-hidden className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.35),transparent)]" />
            <div className="relative">
              <h2 className="text-[26px] font-semibold tracking-[-0.035em]">Still stuck?</h2>
              <p className="mt-1 text-white/65">Email us and a real person will reply within one working day.</p>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <a href="mailto:contactus@botlify.site" className="inline-flex h-11 items-center rounded-[10px] bg-brand-500 px-5 text-[15px] font-semibold text-onbrand transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]">
                Email support
              </a>
              <Link to="/docs" className="inline-flex h-11 items-center rounded-[10px] border border-white/25 px-5 text-[15px] font-semibold text-white transition-colors hover:border-white">
                Read the docs
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
