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
import { useEffect, useState } from "react";
import { Check, Loader2, Mail, Sparkles } from "lucide-react";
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
      "2 booking channels (e.g. Booking.com + Airbnb)",
      "AI guest messaging: drafts + auto-reply",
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
      "All 4 channels: Booking.com, Airbnb, Trip.com, Expedia",
      "AI guest messaging: drafts + auto-reply",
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
      "All 4 channels: Booking.com, Airbnb, Trip.com, Expedia",
      "AI guest messaging: drafts + auto-reply",
      "Replies in every language",
      "Unlimited staff logins",
      "Done-for-you setup · priority + WhatsApp/phone support",
    ],
  },
];

const ORDER = { hotel_starter: 1, hotel_pro: 2, hotel_business: 3 };
const fmt = (n) => `$${Number(n).toLocaleString("en-US")}`;

/** Load plans once; returns { plans, sandbox }. */
export function usePlans() {
  const [state, setState] = useState({ plans: FALLBACK_PLANS, sandbox: false, loaded: false });
  useEffect(() => {
    let alive = true;
    api
      .get("/billing/plans")
      .then(({ data }) => {
        if (alive && data?.plans?.length) setState({ plans: data.plans, sandbox: !!data.sandbox, loaded: true });
      })
      .catch(() => alive && setState((s) => ({ ...s, loaded: true })));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}

export default function PlanGrid({ onPick, busyKey = null, currentPlan = null, currentCycle = null, ctaLabel }) {
  const { plans, sandbox } = usePlans();
  const [cycle, setCycle] = useState(currentCycle === "annual" ? "annual" : "monthly");
  const curTier = ORDER[currentPlan] || 0;

  return (
    <div>
      {sandbox && (
        <div className="mx-auto mb-5 max-w-xl rounded-xl bg-amber-50 px-4 py-2.5 text-center text-[13px] text-amber-900 ring-1 ring-amber-600/15">
          <b>Test mode:</b> payments go to Creem's sandbox. Use test card <span className="font-mono">4242 4242 4242 4242</span>, any future date, any CVC.
        </div>
      )}

      {/* Cycle toggle */}
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full bg-ink-900/[0.05] p-1 ring-1 ring-ink-900/[0.06]">
          {[
            ["monthly", "Monthly"],
            ["annual", "Yearly · 2 months free"],
          ].map(([v, l]) => (
            <button
              key={v}
              type="button"
              onClick={() => setCycle(v)}
              className={clsx(
                "min-h-[38px] rounded-full px-4 text-[13px] font-semibold transition-all duration-300",
                cycle === v ? "bg-white text-ink-950 shadow-sm" : "text-ink-600 hover:text-ink-900",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p) => {
          const key = p.key || p.id;
          const price = cycle === "annual" ? p.annualPrice : p.monthlyPrice;
          const tier = ORDER[key] || 0;
          const isCurrent = currentPlan === key && (currentCycle || "monthly") === cycle;
          const isDowngrade = curTier && tier < curTier;
          const featured = p.recommended;
          return (
            <div
              key={key}
              className={clsx(
                "relative flex flex-col rounded-3xl bg-white p-6 ring-1 transition-all duration-300",
                featured
                  ? "ring-2 ring-sunset-flame shadow-[0_30px_60px_-30px_rgb(var(--brand-500)/0.45)] md:-translate-y-2"
                  : "ring-ink-900/[0.08] shadow-[0_20px_40px_-30px_rgb(var(--ink-950)/0.25)]",
              )}
            >
              {featured && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-sunset px-3 py-1 text-[11px] font-semibold text-white shadow">
                  <Sparkles className="h-3 w-3" /> Most popular
                </span>
              )}
              <div className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">{p.name}</div>
              <p className="mt-1 text-[13px] text-ink-500">{p.tagline}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold tracking-[-0.04em] text-ink-950 tabular-nums">{fmt(price)}</span>
                <span className="text-sm text-ink-500">/{cycle === "annual" ? "year" : "month"}</span>
              </div>
              <p className="mt-1 min-h-[18px] text-[12px] text-ink-500">
                {cycle === "annual" ? `${fmt(Math.round(p.annualPrice / 12))}/mo billed yearly` : `or ${fmt(p.annualPrice)}/year (2 months free)`}
              </p>
              <div className="mt-3 inline-flex self-start rounded-full bg-sunset-soft px-2.5 py-1 text-[12px] font-semibold text-sunset-flame">
                {p.roomsLabel}
              </div>

              <ul className="mt-5 flex-1 space-y-2.5">
                {(p.highlights || []).map((h) => (
                  <li key={h} className="flex items-start gap-2 text-[13.5px] text-ink-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.4} />
                    {h}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                disabled={isCurrent || isDowngrade || !!busyKey}
                onClick={() => onPick?.({ ...p, key }, cycle)}
                className={clsx("mt-6 w-full min-h-[46px]", featured ? "btn-primary" : "btn-secondary", (isCurrent || isDowngrade) && "opacity-60")}
              >
                {busyKey === key ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {isCurrent
                  ? "Current plan"
                  : isDowngrade
                    ? "Contact us to downgrade"
                    : ctaLabel
                      ? ctaLabel(p)
                      : `Start ${p.trialDays || 3}-day free trial`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-white/70 p-4 text-[13px] text-ink-700 ring-1 ring-ink-900/[0.06]">
          <b className="text-ink-900">Need a 3rd or 4th channel on Starter?</b> Add an extra channel for $10/month, no need to upgrade.
        </div>
        <a
          href="mailto:contactus@botlify.site?subject=Botlify%20custom%20pricing%20(60%2B%20rooms)"
          className="group flex items-center gap-3 rounded-2xl bg-white/70 p-4 text-[13px] text-ink-700 ring-1 ring-ink-900/[0.06] transition-transform duration-300 hover:-translate-y-0.5"
        >
          <Mail className="h-5 w-5 shrink-0 text-sunset-flame" />
          <span>
            <b className="text-ink-900">60+ rooms or several properties?</b> Contact us for custom pricing.
          </span>
        </a>
      </div>
      <p className="mt-4 text-center text-[12px] text-ink-500">
        No per-booking fees, ever. Card required for the 3-day trial · cancel anytime · prices in USD.
      </p>
    </div>
  );
}
