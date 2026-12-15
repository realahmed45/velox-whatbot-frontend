/**
 * PlanGrid — the three Botlify plans (Starter · Pro · Business), one shared
 * component for the public pricing page, the signup plan picker and Billing.
 *
 * Plans come from GET /billing/plans (source of truth: backend config/plans.js);
 * FALLBACK_PLANS keeps the page useful if the API is slow. No per-booking
 * charges, just the plan fee. 60+ rooms → "Contact us" (no fourth plan).
 *
 * Props
 *  onPick(plan, cycle)   "monthly" | "annual"; parent starts the Creem checkout
 *  busyKey               plan key whose button shows a spinner
 *  currentPlan           the workspace's plan key (card shows "Current plan")
 *  currentCycle          "monthly" | "annual"
 *  ctaLabel(plan)        optional custom button label
 */
import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { Check, Loader2, Mail } from "lucide-react";
import { clsx } from "clsx";
import api from "@/services/api";

export const FALLBACK_PLANS = [
  {
    key: "hotel_starter",
    name: "Starter",
    tagline: "Small guesthouses and boutique hotels",
    roomsLabel: "Up to 10 rooms",
    monthlyPrice: 49,
    annualPrice: 490,
    trialDays: 3,
    highlights: [
      "Up to 10 rooms",
      "2 booking sites (e.g. Booking.com + Airbnb), more for $10/month each",
      "AI replies: Booking.com ✓ Airbnb ✓ · Expedia, Trip.com (coming soon)",
      "Replies in every language",
      "1 staff login",
      "Self-serve onboarding · email support",
    ],
  },
  {
    key: "hotel_pro",
    name: "Pro",
    tagline: "Typical small hotels",
    roomsLabel: "11–30 rooms",
    monthlyPrice: 89,
    annualPrice: 890,
    trialDays: 3,
    recommended: true,
    highlights: [
      "Up to 30 rooms",
      "Up to 5 booking sites, your choice of Booking.com, Airbnb, Expedia, Trip.com, Agoda, Hostelworld",
      "AI replies: Booking.com ✓ Airbnb ✓ · Expedia, Trip.com (coming soon)",
      "Replies in every language",
      "3 staff logins",
      "Setup call · priority email support",
    ],
  },
  {
    key: "hotel_business",
    name: "Business",
    tagline: "Larger independent hotels",
    roomsLabel: "31–60 rooms",
    monthlyPrice: 139,
    annualPrice: 1390,
    trialDays: 3,
    highlights: [
      "Up to 60 rooms",
      "All 6 booking sites: Booking.com, Airbnb, Expedia, Trip.com, Agoda, Hostelworld",
      "AI replies: Booking.com ✓ Airbnb ✓ · Expedia, Trip.com (coming soon)",
      "Replies in every language",
      "Unlimited staff logins",
      "Done-for-you setup · priority + WhatsApp/phone support",
    ],
  },
];

const ORDER = { hotel_starter: 1, hotel_pro: 2, hotel_business: 3 };
const fmt = (n) => `$${Number(n).toLocaleString("en-US")}`;

/** A price that counts smoothly to its new value when the period changes. */
export function AnimatedPrice({ value }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    if (reduce) {
      setV(value);
      return undefined;
    }
    const c = animate(prev.current, value, { duration: 0.45, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    prev.current = value;
    return () => c.stop();
  }, [value, reduce]);
  return <span className="tabular-nums">{fmt(v)}</span>;
}

/** Load plans once; returns { plans, sandbox }. */
export function usePlans() {
  const [state, setState] = useState({ plans: FALLBACK_PLANS, sandbox: false, loaded: false });
  useEffect(() => {
    let alive = true;
    api
      .get("/billing/plans")
      .then(({ data }) => {
        if (alive && data?.plans?.length) setState({ plans: data.plans, sandbox: !!data.sandbox, freePlan: !!data.freePlan, loaded: true });
      })
      .catch(() => alive && setState((s) => ({ ...s, loaded: true })));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}

const ROOMS = { hotel_starter: 10, hotel_pro: 30, hotel_business: 60 };

/** The room-key card on top of each plan ("10 rooms max", "↑ INSERT"). */
function RoomKey({ planKey, name, featured }) {
  const n = ROOMS[planKey] ?? "";
  if (planKey === "hotel_business") {
    return (
      <div className="relative h-[200px] overflow-hidden rounded-[18px] border border-ink-950 bg-ink-950 p-5 text-white">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em]">
          <span>{name}</span>
          <span aria-hidden>↑ Insert</span>
        </div>
        <span aria-hidden className="mt-5 block h-8 w-11 rounded-[8px] bg-brand-500" />
        <div className="absolute bottom-5 left-5 flex items-baseline gap-2">
          <span className="font-display text-[64px] font-extrabold leading-none tracking-[-0.05em] text-brand-500">{n}</span>
          <span className="text-[13px] text-white/70">rooms max</span>
        </div>
      </div>
    );
  }
  if (featured) {
    return (
      <div className="relative h-[200px] overflow-hidden rounded-[18px] border border-ink-950 bg-brand-500 p-5 text-ink-950 shadow-[0_30px_60px_-30px_rgb(var(--brand-500)/0.9)]">
        <span aria-hidden className="absolute -right-10 top-2 h-56 w-56 rounded-full border-[28px] border-white/20" />
        <div className="relative flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em]">
          <span>{name} · Most popular</span>
          <span aria-hidden>↑ Insert</span>
        </div>
        <div className="absolute bottom-5 left-5 flex items-baseline gap-2">
          <span className="font-display text-[64px] font-extrabold leading-none tracking-[-0.05em]">{n}</span>
          <span className="text-[13px] text-ink-950/75">rooms max</span>
        </div>
      </div>
    );
  }
  return (
    <div className="relative h-[200px] overflow-hidden rounded-[18px] border border-ink-950 bg-white text-ink-950">
      <div className="flex items-center justify-between px-5 pt-5 text-[11px] font-semibold uppercase tracking-[0.18em]">
        <span>{name}</span>
        <span aria-hidden>↑ Insert</span>
      </div>
      <span aria-hidden className="mt-4 block h-6 w-full bg-brand-500" />
      <div className="absolute bottom-5 left-5 flex items-baseline gap-2">
        <span className="font-display text-[64px] font-extrabold leading-none tracking-[-0.05em]">{n}</span>
        <span className="text-[13px] text-ink-600">rooms max</span>
      </div>
    </div>
  );
}

export default function PlanGrid({ onPick, busyKey = null, currentPlan = null, currentCycle = null, ctaLabel }) {
  const { plans, sandbox } = usePlans();
  const [cycle, setCycle] = useState(currentCycle === "annual" ? "annual" : "monthly");
  const curTier = ORDER[currentPlan] || 0;

  return (
    <div>
      {sandbox && (
        <div className="mx-auto mb-6 max-w-xl rounded-2xl border border-ink-950 bg-peach px-4 py-3 text-center text-[13px] text-ink-900">
          <b>Test mode:</b> payments go to Creem's sandbox. Use test card <span className="font-mono">4242 4242 4242 4242</span>, any future date, any CVC.
        </div>
      )}

      {/* Monthly / Yearly — black active pill */}
      <div className="mb-8 flex justify-center sm:justify-end">
        <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-full border border-ink-950 bg-white p-1">
          {[
            ["monthly", "Monthly"],
            ["annual", "Yearly · 2 months free"],
          ].map(([v, l]) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={cycle === v}
              onClick={() => setCycle(v)}
              className={clsx("relative min-h-[40px] rounded-full px-4 text-[14px] font-semibold transition-colors sm:px-5", cycle === v ? "text-white" : "text-ink-800 hover:text-ink-950")}
            >
              {cycle === v && (
                <motion.span layoutId="plangrid-pill" className="absolute inset-0 rounded-full bg-ink-950" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              )}
              <span className="relative">{l}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
        {plans.map((p) => {
          const key = p.key || p.id;
          const price = cycle === "annual" ? p.annualPrice : p.monthlyPrice;
          const tier = ORDER[key] || 0;
          const isCurrent = currentPlan === key && (currentCycle || "monthly") === cycle;
          const isDowngrade = curTier && tier < curTier;
          const featured = p.recommended;
          const lines = (p.highlights || []).filter((h) => !/^Up to \d+ rooms$/i.test(h));
          return (
            <div key={key} className="flex flex-col">
              <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 380, damping: 26 }}>
                <RoomKey planKey={key} name={p.name} featured={featured} />
              </motion.div>
              <div className="mt-6 flex items-baseline gap-1.5 px-1">
                <span className="font-display text-[44px] font-extrabold leading-none tracking-[-0.05em] text-ink-950">
                  <AnimatedPrice value={price} />
                </span>
                <span className="text-[16px] text-ink-600">/{cycle === "annual" ? "year" : "month"}</span>
              </div>
              <p className="mt-1 min-h-[18px] px-1 text-[12.5px] text-ink-500">
                {cycle === "annual" ? `${fmt(Math.round(p.annualPrice / 12))}/mo billed yearly` : `or ${fmt(p.annualPrice)}/year, 2 months free`}
              </p>
              <ul className="mt-4 flex-1 space-y-2 px-1">
                {lines.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-[15px] text-ink-800">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.4} />
                    {h}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={isCurrent || isDowngrade || !!busyKey}
                onClick={() => onPick?.({ ...p, key }, cycle)}
                className={clsx(
                  "mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:translate-y-0 disabled:opacity-60",
                  featured
                    ? "border border-ink-950 bg-brand-500 text-onbrand hover:bg-brand-400"
                    : "border-[1.5px] border-ink-950 bg-transparent text-ink-950 hover:bg-ink-950 hover:text-white",
                )}
              >
                {busyKey === key ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {isCurrent ? "Current plan" : isDowngrade ? "Contact us to downgrade" : ctaLabel ? ctaLabel(p) : `Start ${p.trialDays || 3}-day free trial`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[18px] border border-ink-950 bg-peach p-4 text-[14px] text-ink-800">
          <b className="text-ink-950">Need a 3rd or 4th channel on Starter?</b> Add an extra channel for $10/month, no need to upgrade.
        </div>
        <a
          href="mailto:contactus@botlify.site?subject=Botlify%20custom%20pricing%20(60%2B%20rooms)"
          className="group flex items-center gap-3 rounded-[18px] border border-ink-950 bg-white p-4 text-[14px] text-ink-800 transition-transform duration-300 hover:-translate-y-0.5"
        >
          <Mail className="h-5 w-5 shrink-0 text-brand-600" />
          <span>
            <b className="text-ink-950">60+ rooms or several properties?</b> <span className="font-semibold text-brand-600">Contact us →</span>
          </span>
        </a>
      </div>
      <p className="mt-4 text-center text-[12.5px] text-ink-500">No per-booking fees, ever. Card required for the 3-day trial · cancel anytime · prices in USD.</p>
    </div>
  );
}
