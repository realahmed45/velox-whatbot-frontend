/**
 * Contact — email support, help center and a short FAQ, in the white-first
 * design. Rendered inside MarketingLayout (shared header/footer).
 */
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Mail } from "lucide-react";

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

const CARD =
  "group block h-full rounded-2xl border border-ink-200 bg-white p-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_48px_-30px_rgba(10,10,10,0.3)] active:scale-[0.99]";

const FAQ = [
  ["How quickly will I get a reply?", "We usually reply within one working day, Monday to Friday."],
  ["What should I include in my email?", "Your account email, your hotel's name, and a short description of the question. Screenshots help if something looks wrong."],
  ["Can you help me get onto Booking.com or Airbnb?", "Yes. Use Get listed in your dashboard to do it step by step, or ask us and our team will set it up with you."],
  ["Can I request a feature?", "Please do. Email us what you need and why; every request is read."],
];

export default function ContactPage() {
  return (
    <div className="bg-white font-geist text-ink-950">
      <section className="relative overflow-hidden border-b border-ink-200 bg-offwhite">
        <div aria-hidden className="absolute left-1/2 top-[-240px] h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.16),transparent)]" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24">
          <Reveal>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">Contact</p>
            <h1 className="mt-3 text-[44px] font-semibold leading-[1] tracking-[-0.045em] sm:text-[64px]">Talk to a human.</h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink-600">
              Questions about plans, connecting Booking.com, Airbnb, Trip.com or Expedia, or getting your hotel listed? We're
              happy to help.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <a href="mailto:contactus@botlify.site" className={CARD}>
              <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-brand-500 text-onbrand transition-transform duration-300 group-hover:-rotate-6">
                <Mail className="h-5 w-5" strokeWidth={1.9} />
              </span>
              <h2 className="mt-5 text-[19px] font-semibold tracking-[-0.02em]">Email us</h2>
              <p className="mt-1.5 text-[15px] text-ink-600">We reply within one working day.</p>
              <p className="mt-4 inline-flex items-center gap-1 break-all text-[15px] font-semibold text-brand-600">
                contactus@botlify.site
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </p>
            </a>
          </Reveal>
          <Reveal delay={0.06}>
            <Link to="/help" className={CARD}>
              <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:-rotate-6">
                <BookOpen className="h-5 w-5" strokeWidth={1.9} />
              </span>
              <h2 className="mt-5 text-[19px] font-semibold tracking-[-0.02em]">Help center</h2>
              <p className="mt-1.5 text-[15px] text-ink-600">Guides for setup, booking sites and training your AI.</p>
              <p className="mt-4 inline-flex items-center gap-1 text-[15px] font-semibold text-ink-900">
                Visit the help center <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </p>
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <h2 className="text-[30px] font-semibold tracking-[-0.04em]">Common questions</h2>
          <div className="mt-6 divide-y divide-ink-200 border-y border-ink-200">
            {FAQ.map(([q, a]) => (
              <div key={q} className="py-5">
                <h3 className="text-[16px] font-semibold">{q}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-600">{a}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-8 py-12 text-center text-white">
            <div aria-hidden className="absolute -top-24 left-1/2 h-60 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.35),transparent)]" />
            <h2 className="relative text-[30px] font-semibold tracking-[-0.04em]">Let your AI answer guests tonight.</h2>
            <p className="relative mt-2 text-white/65">3-day free trial. No booking fees.</p>
            <Link
              to="/register"
              className="relative mt-7 inline-flex h-12 items-center gap-2 rounded-[10px] bg-brand-500 px-6 text-[15px] font-semibold text-onbrand transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]"
            >
              Start free trial <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
