/**
 * Botlify public footer (owner's design): a dark hairline, the logo with ©,
 * and a quiet row of links — plus a compact row of SEO pages underneath.
 */
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { FOOTER_SEO_LINKS } from "@/data/seoPages";

const MAIN = [
  { label: "Product", href: "/#features" },
  { label: "Pricing", to: "/pricing" },
  { label: "Become an agent", to: "/agents" },
  { label: "Guide", to: "/guide" },
  { label: "Help", to: "/help" },
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Contact", to: "/contact" },
];

const L = ({ l, className }) =>
  l.to ? (
    <Link to={l.to} className={className}>
      {l.label}
    </Link>
  ) : (
    <a href={l.href} className={className}>
      {l.label}
    </a>
  );

export default function Footer() {
  return (
    <footer className="bg-cream font-sans text-ink-950">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="border-t border-ink-950/70" />
        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="text-[14px] text-ink-500">© {new Date().getFullYear()}</span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {MAIN.map((l) => (
              <L key={l.label} l={l} className="text-[15px] text-ink-800 transition-colors hover:text-brand-600" />
            ))}
          </nav>
        </div>
        <nav aria-label="Solutions" className="flex flex-wrap gap-x-5 gap-y-2 border-t border-ink-950/10 py-6 text-[13px]">
          {FOOTER_SEO_LINKS.map((l) => (
            <Link key={l.path} to={l.path} className="text-ink-500 transition-colors hover:text-brand-600">
              {l.label}
            </Link>
          ))}
          <a href="mailto:contactus@botlify.site" className="text-ink-500 hover:text-brand-600 sm:ml-auto">
            contactus@botlify.site
          </a>
        </nav>
      </div>
    </footer>
  );
}
