/**
 * Botlify public footer — every marketing page. Near-black (one of the few
 * deliberate black surfaces), four link columns including the SEO landing
 * pages, and an oversized crest-serif wordmark sign-off.
 */
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { FOOTER_SEO_LINKS } from "@/data/seoPages";

const COLS = [
  {
    title: "Product",
    links: [
      { label: "Features", to: "/features" },
      { label: "How it works", href: "/#how" },
      { label: "Pricing", to: "/pricing" },
      { label: "List your hotel", to: "/list-your-hotel" },
      { label: "Guide", to: "/guide" },
    ],
  },
  { title: "Solutions", links: FOOTER_SEO_LINKS.slice(0, 7).map((l) => ({ label: l.label, to: l.path })) },
  { title: "For hotels", links: FOOTER_SEO_LINKS.slice(7).map((l) => ({ label: l.label, to: l.path })) },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Consultant program", to: "/consultants" },
      { label: "Help", to: "/help" },
      { label: "Contact", to: "/contact" },
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
    ],
  },
];

const LINK = "text-[14px] text-white/60 transition-colors duration-200 hover:text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 font-geist text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo size="sm" dark />
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-white/60">
              The AI channel manager for hotels. Rooms, rates and availability in sync across Booking.com, Airbnb, Trip.com
              and Expedia, and every guest answered, 24/7.
            </p>
            <a href="mailto:contactus@botlify.site" className="mt-5 inline-block text-[14.5px] font-medium text-white underline decoration-brand-500 decoration-2 underline-offset-4 hover:text-brand-400">
              contactus@botlify.site
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">{c.title}</p>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link to={l.to} className={LINK}>
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} className={LINK}>
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Botlify. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Answering guests 24/7
          </p>
        </div>

        <p aria-hidden className="pointer-events-none mt-6 select-none whitespace-nowrap text-center font-crest text-[24vw] font-semibold leading-[0.8] tracking-[-0.04em] text-white/[0.06] lg:text-[290px]">
          Botlify<span className="text-brand-500/50">.</span>
        </p>
      </div>
    </footer>
  );
}
