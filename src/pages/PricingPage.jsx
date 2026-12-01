/**
 * Pricing — three plans, no per-booking charges (Dec 2026):
 *   Starter  $49/mo · $490/yr    up to 10 rooms, 2 channels, 1 login
 *   Pro      $89/mo · $890/yr    11–30 rooms, all 4 channels, 3 logins (most popular)
 *   Business $139/mo · $1,390/yr 31–60 rooms, all 4 channels, unlimited logins
 * 60+ rooms → contact us. Add-on: extra channel on Starter, $10/mo.
 *
 * Used as the public /pricing page and embedded (Billing, Reactivate,
 * /dashboard/pricing). Picking a plan starts a Creem checkout (3-day trial,
 * card upfront); logged-out visitors register first, carrying the plan.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Check, Hotel, Minus } from "lucide-react";
import api from "@/services/api";
import { useAuthStore } from "@/store/authStore";
import { Reveal } from "@/components/fx";
import PlanGrid from "@/components/billing/PlanGrid";

const normCycle = (c) => (c === "annual" || c === "yearly" ? "annual" : "monthly");

const COMPARE = [
  ["Who it's for", "Small guesthouses and boutique hotels", "Typical small hotels", "Larger independent hotels"],
  ["Rooms / units", "Up to 10", "11–30", "31–60"],
  ["Monthly", "$49", "$89", "$139"],
  ["Yearly (2 months free)", "$490", "$890", "$1,390"],
  ["Booking channels", "2 (e.g. Booking.com + Airbnb)", "All 4", "All 4"],
  ["AI guest messaging", "Drafts + auto-reply", "Drafts + auto-reply", "Drafts + auto-reply"],
  ["Languages", "All", "All", "All"],
  ["Staff logins", "1", "3", "Unlimited"],
  ["Onboarding", "Self-serve", "Self-serve + setup call", "Done-for-you setup"],
  ["Support", "Email", "Priority email", "Priority + WhatsApp/phone"],
];

const FAQ = [
  ["Do you take a cut of my bookings?", "No. You pay the plan fee only. Booking.com, Airbnb, Trip.com and Expedia charge their own commission as usual; Botlify adds nothing on top."],
  ["Which booking sites can I connect?", "Booking.com, Airbnb, Trip.com and Expedia. Rooms, rates and availability stay in sync, and your AI answers guests inside each site's inbox."],
  ["What happens after the 3-day trial?", "Your card is charged for the plan you picked. Cancel any time before the trial ends and you won't pay anything."],
  ["I'm on Starter but need a 3rd channel.", "Add an extra channel for $10/month from Settings → Billing. Two extras give you all 4 channels."],
  ["I have more than 60 rooms.", "Contact us at contactus@botlify.site and we'll put together custom pricing."],
];

export default function PricingPage({ embedded = false, currentPlan = null, currentCycle = null }) {
  const navigate = useNavigate();
  const isAuthenticated = !!useAuthStore((s) => s.token);
  const [busy, setBusy] = useState(null);

  const handlePick = async (plan, cycle) => {
    if (!isAuthenticated) {
      navigate(`/register?plan=${plan.key}&cycle=${cycle}`);
      return;
    }
    setBusy(plan.key);
    try {
      const { data } = await api.post("/billing/creem/checkout", { plan: plan.key, billingCycle: cycle });
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("No checkout URL returned");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't start checkout. Please try again.");
      setBusy(null);
    }
  };

  const grid = (
    <PlanGrid onPick={handlePick} busyKey={busy} currentPlan={currentPlan} currentCycle={currentCycle ? normCycle(currentCycle) : null} />
  );

  if (embedded) return grid;

  return (
    <div className="relative isolate overflow-hidden bg-white px-4 py-20 text-ink-950 sm:py-28">
      <div aria-hidden className="absolute left-1/2 top-[-260px] -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.18),transparent)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(rgba(10,10,10,0.12)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-sm">
              <Hotel className="h-3.5 w-3.5 text-brand-600" strokeWidth={1.8} /> The AI channel manager for hotels
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-6 text-[44px] font-semibold leading-[1] tracking-[-0.045em] text-ink-950 sm:text-[64px]">
              Simple, honest <span className="text-brand-500">pricing</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink-600 sm:text-base">
              Sync Booking.com, Airbnb, Trip.com and Expedia, and let your AI answer every guest in their inbox. One flat monthly
              price. No per-booking fees.
            </p>
          </Reveal>
        </div>

        {grid}

        {/* Comparison */}
        <div className="mt-20">
          <h2 className="text-center font-display text-3xl font-semibold tracking-[-0.03em] text-ink-950">Compare plans</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-ink-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-ink-900/[0.06] text-ink-500">
                  <th className="p-4 font-medium" />
                  <th className="p-4 font-semibold text-ink-900">Starter</th>
                  <th className="p-4 font-semibold text-ink-900">
                    Pro <span className="ml-1 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] text-brand-600">Most popular</span>
                  </th>
                  <th className="p-4 font-semibold text-ink-900">Business</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-900/[0.05]">
                {COMPARE.map(([label, ...cells]) => (
                  <tr key={label}>
                    <td className="p-4 font-medium text-ink-600">{label}</td>
                    {cells.map((c, i) => (
                      <td key={i} className="p-4 text-ink-900">
                        {c === "✓" ? <Check className="h-4 w-4 text-emerald-600" /> : c === "-" ? <Minus className="h-4 w-4 text-ink-300" /> : c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-20 max-w-3xl">
          <h2 className="text-center font-display text-3xl font-semibold tracking-[-0.03em] text-ink-950">Questions</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-ink-200 bg-white p-5">
                <summary className="cursor-pointer list-none font-semibold text-ink-900">{q}</summary>
                <p className="mt-2 text-[14px] text-ink-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
