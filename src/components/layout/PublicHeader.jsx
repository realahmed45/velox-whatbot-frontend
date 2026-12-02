import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import Logo from "@/components/Logo";

/**
 * Public header — every marketing page. White, sticky; once you scroll it
 * shrinks (72 → 60px) and turns into frosted glass with a hairline. The mobile
 * menu drops down with a spring and staggered links. Primary action: orange
 * with near-black text (AA). `tone` is accepted for old call sites.
 */
const NAV = [
  { label: "Product", href: "/#features" },
  { label: "How it works", href: "/#how" },
  { label: "Try it", href: "/#try" },
  { label: "Pricing", to: "/pricing" },
  { label: "Become an agent", to: "/agents" },
];

const CTA =
  "inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-500 px-5 text-[15px] font-semibold text-onbrand transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-brand-400 active:scale-[0.98]";

function NavItem({ l, className, onClick, active }) {
  return l.to ? (
    <Link to={l.to} className={className} onClick={onClick} aria-current={active ? "page" : undefined}>
      {l.label}
    </Link>
  ) : (
    <a href={l.href} className={className} onClick={onClick}>
      {l.label}
    </a>
  );
}

export default function PublicHeader() {
  const isAuthed = !!useAuthStore((s) => s.token);
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full font-geist transition-[background-color,box-shadow,height] duration-300 ${
        scrolled || open
          ? "bg-cream/90 shadow-[0_1px_0_rgba(17,17,17,0.12)] backdrop-blur-xl"
          : "bg-cream shadow-[0_1px_0_rgba(17,17,17,0.06)]"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center gap-6 px-4 transition-[height] duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-[60px]" : "h-[72px]"
        }`}
      >
        <Link to="/" aria-label="Botlify home" className="shrink-0">
          <Logo size="sm" />
        </Link>
        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-1 md:flex">
          {NAV.map((l) => (
            <NavItem
              key={l.label}
              l={l}
              active={l.to === pathname}
              className="rounded-full px-3.5 py-2 text-[15px] font-medium text-ink-800 transition-colors hover:bg-peach hover:text-ink-950 aria-[current=page]:bg-peach"
            />
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {isAuthed ? (
            <Link to="/dashboard" className={`${CTA} hidden sm:inline-flex`}>
              Open dashboard <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <>
              <Link to="/login" className="hidden rounded-full px-3.5 py-2 text-[15px] font-medium text-ink-950 hover:bg-peach sm:inline-flex">
                Log in
              </Link>
              <Link to="/register" className={`${CTA} hidden sm:inline-flex`}>
                Start free trial
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink-950 text-ink-950 transition-colors hover:bg-peach md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "m"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="border-t border-ink-950/15 bg-cream px-4 pb-6 pt-3 md:hidden"
          >
            {NAV.map((l, i) => (
              <motion.div key={l.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                <NavItem l={l} onClick={() => setOpen(false)} className="block rounded-2xl px-3 py-3.5 font-display text-[22px] font-extrabold tracking-[-0.03em] text-ink-950 hover:bg-peach" />
              </motion.div>
            ))}
            <div className="mt-3 grid gap-2">
              {isAuthed ? (
                <Link to="/dashboard" className={`${CTA} justify-center`}>
                  Open dashboard
                </Link>
              ) : (
                <>
                  <Link to="/register" className={`${CTA} h-12 justify-center`}>
                    Start free trial
                  </Link>
                  <Link to="/login" className="inline-flex h-12 items-center justify-center rounded-full border-[1.5px] border-ink-950 text-[15px] font-semibold text-ink-950">
                    Log in
                  </Link>
                </>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
