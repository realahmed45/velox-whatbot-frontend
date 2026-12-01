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

function SpotlightCard({ children }) {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerLeave={() => setPos({ x: -400, y: -400 })}
      className="group relative h-full overflow-hidden rounded-2xl border border-ink-200 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_20px_40px_-24px_rgba(255,90,31,0.45)]"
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
    <div className="border-b border-ink-200">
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
    <div className="bg-white text-ink-950">
      <Seo title={page.title} description={page.description} path={page.path} jsonLd={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 sm:pt-28 lg:px-8">
          <FadeUp>
            <nav aria-label="Breadcrumb" className="text-[13px] text-ink-500">
              <Link to="/" className="hover:text-ink-950">Botlify</Link> <span aria-hidden>/</span> <span>{page.kicker}</span>
            </nav>
          </FadeUp>
          <FadeUp delay={0.05}>
            <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">{page.kicker}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">{page.h1}</h1>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-600 sm:text-lg">{page.intro}</p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary min-h-[48px] px-6 text-[15px]">
                Start 3-day free trial <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary min-h-[48px] px-6 text-[15px]">
                See pricing
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Sections */}
      <section className="bg-offwhite py-20">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
          {page.sections.map((s, i) => (
            <FadeUp key={s.title} delay={Math.min(i, 5) * 0.06}>
              <SpotlightCard>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-[15px] font-bold text-brand-600">{i + 1}</span>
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
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Questions</h2>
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

      {/* CTA band — near-black */}
      <section className="bg-ink-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <FadeUp>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">Try Botlify free for 3 days</h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] text-white/70">
              Plans from $49 a month. No booking fees. Cancel any time before the trial ends and you pay nothing.
            </p>
            <Link to="/register" className="btn-primary mt-8 min-h-[52px] px-7 text-[16px]">
              Start free trial <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
