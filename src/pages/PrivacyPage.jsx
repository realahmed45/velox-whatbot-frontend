import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Check, Mail, ShieldCheck } from "lucide-react";

const SECTIONS = [
  {
    h: "Introduction",
    p: 'Botlify ("we", "our", "us") operates the Botlify platform at botlify.site: an AI channel manager that lets hotels and other accommodation businesses keep their rooms, rates and availability in sync across online travel agencies (Booking.com, Airbnb, Trip.com and Expedia) and answer guest messages in those platforms\' inboxes with AI. This policy explains what data we collect, how we use it, and the choices you have.',
  },
  {
    h: "Who the Data Belongs To",
    p: "Botlify processes two kinds of people's data. It's important to be clear about both:",
    ul: [
      "Account holders (our customers): the business owners and their team members who sign up for Botlify.",
      "Guests of our customers: the people who message our customers through connected online travel agency inboxes, or whose reservations are synced from them. For their data, our customer is the controller and Botlify is a processor acting on the customer's instructions.",
    ],
  },
  {
    h: "Information We Collect",
    p: "Account and profile: name, email address, password (stored only as a salted bcrypt hash, never in plain text), and, if you sign in with Google, your Google account ID and profile picture. When you connect an online travel agency we store the access details needed to sync with it.",
    ul: [
      "Property details you enter: rooms, rates, photos, policies, and the answers you give when training your AI.",
      "Guest messages received through connected online travel agency inboxes, reservation details synced from connected platforms, and the guest records (name, contact details) that come with them.",
      "Listing details you enter in Get listed (business name, licence and tax numbers, contact details). We never ask for ID scans or bank details: you enter those directly with each booking site.",
      "Usage and diagnostic data: log-ins, feature usage, message counts, IP address, browser/device info, and error reports.",
      "Subscription status and plan. Payments are handled by our payment processor, Creem; we never see or store full card numbers.",
    ],
  },
  {
    h: "How We Use Your Information",
    p: "We use the information solely to operate and improve the Service:",
    ul: [
      "Keep rates, availability and reservations in sync across the online travel agencies you connect.",
      "Generate AI replies to guest messages using the hotel knowledge you provide.",
      "Help you prepare listings for booking sites when you use Get listed.",
      "Authenticate you, secure your account, prevent abuse, and apply your plan's limits.",
      "Send you service and account emails, and respond to support requests.",
    ],
  },
  {
    h: "AI Processing",
    p: "When AI replies are on, the text of an incoming guest message and the hotel knowledge you have provided are sent to our AI provider to generate a reply. This data is transmitted securely and is not used by us to train AI models. You can switch AI replies off at any time.",
  },
  {
    h: "Third-Party Services (Sub-Processors)",
    p: "We rely on a small set of vetted providers to run Botlify. Each processes only the data needed for its function:",
    ul: [
      "Channel connectivity partner: connects your online travel agency accounts, syncs rooms, rates, availability and reservations, and delivers guest messages from their inboxes.",
      "Payments (Creem): processes subscription payments as merchant of record.",
      "AI provider (Google Gemini): generates AI replies from message text and your hotel knowledge.",
      "Email (Brevo): sends verification codes, password resets, and account notifications.",
      "Media storage (Cloudinary): hosts the photos you upload.",
      "Infrastructure (MongoDB Atlas, Render, Vercel, Upstash): database and hosting.",
      "Bot protection (Cloudflare Turnstile) and error monitoring: security and reliability.",
    ],
  },
  {
    h: "Data Sharing",
    p: "We do not sell your personal data, and we do not share it for advertising. We disclose data only to the sub-processors listed above (to run the Service), to comply with a valid legal request, or to protect the rights and safety of our users and the Service.",
  },
  {
    h: "Data Security",
    p: "We apply industry-standard safeguards: encryption in transit (HTTPS), encryption at rest for connected-platform access credentials, hashed passwords, rate limiting, input sanitization, and role-based access control for team members.",
  },
  {
    h: "Data Retention & Deletion",
    p: "We keep your data while your account is active. When you disconnect an online travel agency we stop processing its messages immediately. When you delete your workspace or account, we permanently delete your data within 30 days, except where we must keep limited records for legal or accounting reasons.",
  },
  {
    h: "Your Rights",
    p: "Depending on where you live (including under GDPR and CCPA), you have the right to access, correct, export, or delete your personal data, and to object to or restrict certain processing. You can manage most of this in your account settings, or contact us and we will respond promptly.",
  },
  {
    h: "Cookies",
    p: "Botlify uses only essential cookies and browser storage needed to keep you signed in and remember your preferences. We do not use third-party advertising or cross-site tracking cookies.",
  },
  {
    h: "Children",
    p: "Botlify is a business tool not intended for anyone under 16 (or the minimum age in your country). We do not knowingly collect data from children, and will delete such data if we become aware of it.",
  },
  {
    h: "Changes to This Policy",
    p: "We may update this policy as the Service evolves. When we make material changes we will update the date below and, where appropriate, notify you by email or in the app. Continued use after an update means you accept the revised policy.",
  },
];

export default function PrivacyPage() {
  return <LegalShell icon={ShieldCheck} eyebrow="Legal · Privacy" title="Privacy Policy" updated="December 2, 2026" sections={SECTIONS} />;
}

function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

/* ── Shared legal-page shell (also used by TermsPage) ───────────────── */
export function LegalShell({ icon: Icon, eyebrow, title, updated, sections }) {
  return (
    <div className="bg-white font-geist text-ink-950">
      <section className="relative overflow-hidden border-b border-ink-200 bg-offwhite">
        <div aria-hidden className="absolute left-1/2 top-[-240px] h-[440px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.14),transparent)]" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <Reveal>
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-[12px] bg-brand-500 text-onbrand">
              <Icon className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">{eyebrow}</p>
            <h1 className="mt-3 text-[40px] font-semibold leading-[1] tracking-[-0.045em] sm:text-[56px]">{title}</h1>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs text-ink-500">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> Last updated {updated}
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="space-y-10">
          {sections.map((s, i) => (
            <Reveal as="section" key={s.h} className={i > 0 ? "border-t border-ink-200 pt-10" : ""}>
              <h2 className="flex items-baseline gap-3 text-[20px] font-semibold tracking-[-0.025em]">
                <span className="font-mono text-[12px] font-medium tabular-nums text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                {s.h}
              </h2>
              {s.p && <p className="mt-3 text-[15.5px] leading-relaxed text-ink-600">{s.p}</p>}
              {s.ul && (
                <ul className="mt-4 space-y-2.5">
                  {s.ul.map((li) => (
                    <li key={li} className="flex items-start gap-2.5 text-[15.5px] leading-relaxed text-ink-600">
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}

          <section className="border-t border-ink-200 pt-10">
            <h2 className="text-[20px] font-semibold tracking-[-0.025em]">Contact</h2>
            <a
              href="mailto:contactus@botlify.site"
              className="group mt-4 inline-flex max-w-full items-center gap-3 rounded-2xl border border-ink-200 bg-white px-4 py-3 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-brand-200"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-brand-50 text-brand-600">
                <Mail className="h-4 w-4" strokeWidth={1.9} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-ink-950">contactus@botlify.site</span>
                <span className="block text-xs text-ink-500">Questions about this page? We reply within one working day.</span>
              </span>
            </a>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link to="/" className="group inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-500 transition-colors hover:text-ink-950">
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" /> Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
