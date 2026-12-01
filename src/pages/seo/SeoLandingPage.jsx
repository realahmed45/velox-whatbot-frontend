/**
 * SeoLandingPage — renders one entry of src/data/seoPages.js in the Botlify
 * design: white page, tight Geist headline, orange kicker, fade-up reveals,
 * feature cards with a cursor-following orange spotlight, an animated FAQ
 * accordion, related links and a near-black CTA band. Adds FAQPage +
 * BreadcrumbList JSON-LD. Pass `path` (or it reads the current URL).
 */
import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import Seo, { SITE_URL } from "@/components/Seo";
import { seoPageByPath } from "@/data/seoPages";

const ease = [0.16, 1, 0.3, 1];

function FadeUp({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const CARD_TONES = ["bg-white", "bg-peach", "bg-brand-500 [&_p]:!text-ink-950/85 [&_li]:!text-ink-950 [&_svg]:!text-ink-950", "bg-white"];
function SpotlightCard({ children, tone = "bg-white" }) {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerLeave={() => setPos({ x: -400, y: -400 })}
      className={`group relative h-full overflow-hidden rounded-[20px] border border-ink-950 ${tone} p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgb(var(--ink-950))]`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(255,90,31,0.10), transparent 70%)` }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

function Faq({ q, a, open, onToggle }) {
  return (
    <div className="border-b border-ink-950/70">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-left text-[16px] font-semibold text-ink-950"
      >
        {q}
        <ChevronDown className={`h-5 w-5 shrink-0 text-ink-500 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[15px] leading-relaxed text-ink-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SeoLandingPage({ path }) {
  const location = useLocation();
  const page = seoPageByPath(path || location.pathname);
  const [openFaq, setOpenFaq] = useState(0);
  if (!page) return <Navigate to="/" replace />;

  const related = (page.related || []).map((p) => seoPageByPath(p) || { path: p, kicker: p === "/pricing" ? "Pricing" : p.replace("/", "") }).slice(0, 4);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Botlify", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.kicker, item: `${SITE_URL}${page.path}` },
      ],
    },
  ];

  return (
    <div className="bg-cream text-ink-950">
      <Seo title={page.title} description={page.description} path={page.path} jsonLd={jsonLd} />

      {/* Hero — dot grid lit by the cursor, aurora, shimmering headline */}
      <section
        className="relative overflow-hidden [--mx:70%] [--my:20%]"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        }}
      >
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:px-8">
          <FadeUp>
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/80 px-3 py-1.5 text-[12.5px] text-ink-500 backdrop-blur">
              <Link to="/" className="hover:text-ink-950">Botlify</Link> <span aria-hidden>/</span> <span className="font-semibold text-brand-600">{page.kicker}</span>
            </nav>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display mt-7 max-w-4xl text-[42px] font-extrabold leading-[0.98] tracking-[-0.055em] sm:text-[72px]">
              {page.h1.split(" ").map((w, i, arr) =>
                i === arr.length - 1 ? (
                  <span key={i} className="bg-[linear-gradient(110deg,#FF5A1F_20%,#FFB547_40%,#FF5A1F_60%,#C4260A_90%)] bg-[length:250%_100%] bg-clip-text text-transparent motion-safe:animate-[shine_5s_linear_infinite]">
                    {w}
                  </span>
                ) : (
                  <span key={i}>{w} </span>
                ),
              )}
            </h1>
            <style>{`@keyframes shine{to{background-position:-250% 0}}`}</style>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-ink-600">{page.intro}</p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/register" className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full border border-ink-950 bg-brand-500 px-6 text-[15px] font-semibold text-onbrand shadow-[0_14px_34px_-12px_rgba(255,90,31,0.95),inset_0_1px_0_rgba(255,255,255,0.35)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-brand-400 active:scale-[0.98]">
                <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/40 transition-transform duration-700 group-hover:translate-x-[420%]" />
                <span className="relative">Start 3-day free trial</span> <ArrowRight className="relative h-4 w-4" />
              </Link>
              <Link to="/pricing" className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink-950 bg-white/80 px-6 text-[15px] font-semibold text-ink-950 backdrop-blur transition-[transform,border-color] hover:-translate-y-0.5 hover:border-ink-400 active:scale-[0.98]">
                See pricing
              </Link>
            </div>
          </FadeUp>
          <FadeUp delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-2">
              {["Booking.com", "Airbnb", "Trip.com", "Expedia"].map((n) => (
                <span key={n} className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" /> {n}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Sections */}
      <section className="bg-offwhite py-20">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
          {page.sections.map((s, i) => (
            <FadeUp key={s.title} delay={Math.min(i, 5) * 0.06}>
              <SpotlightCard tone={CARD_TONES[i % CARD_TONES.length]}>
                <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-ink-950 bg-white font-mono text-[13px] font-bold text-ink-950">0{i + 1}</span>
                <h2 className="mt-4 text-xl font-semibold tracking-[-0.02em]">{s.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{s.body}</p>
                {s.bullets && (
                  <ul className="mt-4 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[14px] text-ink-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.4} /> {b}
                      </li>
                    ))}
                  </ul>
                )}
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <FadeUp>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">Questions</h2>
          </FadeUp>
          <FadeUp delay={0.05} className="mt-6">
            {page.faqs.map((f, i) => (
              <Faq key={f.q} q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
            ))}
          </FadeUp>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-semibold tracking-[-0.02em]">Keep reading</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <Link
                  key={r.path}
                  to={r.path}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-ink-200 bg-white px-4 py-4 text-[15px] font-medium transition-colors hover:border-brand-300"
                >
                  <span className="capitalize">{r.kicker}</span>
                  <ArrowRight className="h-4 w-4 text-ink-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-600" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA — the orange door-hanger card on a peach band */}
      <section className="bg-offwhite px-4 py-20 sm:px-6">
        <FadeUp>
          <div className="mx-auto max-w-4xl rounded-[28px] border border-ink-950 bg-brand-500 px-6 py-14 text-center text-ink-950 shadow-[10px_10px_0_0_rgb(var(--ink-950))] sm:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em]">Please do not disturb</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.045em] sm:text-5xl">Try Botlify free for 3 days</h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] text-ink-950/80">
              Plans from $49 a month. No booking fees. Cancel any time before the trial ends and you pay nothing.
            </p>
            <Link to="/register" className="mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-ink-950 px-7 text-[16px] font-semibold text-white transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-ink-800 active:scale-[0.98]">
              Start free trial <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}
