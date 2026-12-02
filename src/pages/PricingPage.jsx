/**
 * Pricing — three plans, no per-booking charges (Dec 2026):
 *   Starter  $49/mo · $490/yr    up to 10 rooms, 2 channels, 1 login
 *   Pro      $89/mo · $890/yr    11–30 rooms, up to 5 booking sites, 3 logins (most popular)
 *   Business $139/mo · $1,390/yr 31–60 rooms, all 6 booking sites, unlimited logins
 * 60+ rooms → contact us. Add-on: extra booking site beyond the plan's count, $10/mo.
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
  ["Booking sites", "2 of your choice", "Up to 5 of your choice", "All 6"],
  ["Sites to choose from", "Booking.com, Airbnb, Expedia, Trip.com, Agoda, Hostelworld", "Booking.com, Airbnb, Expedia, Trip.com, Agoda, Hostelworld", "Booking.com, Airbnb, Expedia, Trip.com, Agoda, Hostelworld"],
  ["Extra booking site", "$10/month each", "$10/month for the 6th", "Included"],
  ["Live sync, no double bookings", "✓", "✓", "✓"],
  ["Bookings from every site on one calendar", "✓", "✓", "✓"],
  ["AI guest messaging", "Booking.com ✓ Airbnb ✓ · Expedia, Trip.com (coming soon)", "Booking.com ✓ Airbnb ✓ · Expedia, Trip.com (coming soon)", "Booking.com ✓ Airbnb ✓ · Expedia, Trip.com (coming soon)"],
  ["AI reply mode", "Drafts + auto-reply", "Drafts + auto-reply", "Drafts + auto-reply"],
  ["Languages", "All", "All", "All"],
  ["Staff logins", "1", "3", "Unlimited"],
  ["Onboarding", "Self-serve", "Self-serve + setup call", "Done-for-you setup"],
  ["Support", "Email", "Priority email", "Priority + WhatsApp/phone"],
];

const FAQ = [
  ["Do you take a cut of my bookings?", "No. You pay the plan fee only. Booking.com, Airbnb, Trip.com and Expedia charge their own commission as usual; Botlify adds nothing on top."],
  ["Which booking sites can I connect?", "Booking.com, Airbnb, Expedia, Trip.com, Agoda and Hostelworld. Rooms, rates, availability and bookings stay in sync on every site you connect. Starter includes 2 sites, Pro up to 5 and Business all 6."],
  ["Which booking sites does the AI reply on?", "Booking.com and Airbnb today. Expedia and Trip.com sync your rooms, rates and bookings now; AI replies there are coming."],
  ["What happens after the 3-day trial?", "Your card is charged for the plan you picked. Cancel any time before the trial ends and you won't pay anything."],
  ["I need more booking sites than my plan includes.", "Add each extra site for $10/month from the Channels page, or move up a plan: Pro includes 5 sites and Business all 6."],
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
    <div className="relative isolate overflow-hidden bg-cream px-4 py-16 text-ink-950 sm:py-24">
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-600">
              <Hotel className="h-3.5 w-3.5" strokeWidth={2} /> Pricing
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="font-display mt-3 text-[44px] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink-950 sm:text-[72px]">
              Pick your room <span className="text-brand-500">key.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-700 sm:text-[17px]">
              Three plans by number of rooms. Channel sync and AI messaging in every one. No booking fees, ever.
            </p>
          </Reveal>
        </div>

        {grid}

        {/* Comparison */}
        <div className="mt-20">
          <h2 className="font-display text-[34px] font-extrabold tracking-[-0.045em] text-ink-950 sm:text-[44px]">Compare plans.</h2>
          <div className="mt-8 overflow-x-auto rounded-[20px] border border-ink-950 bg-white">
            <table className="w-full min-w-[640px] text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-ink-950 bg-offwhite text-ink-600">
                  <th className="p-4 font-medium" />
                  <th className="p-4 font-semibold text-ink-900">Starter</th>
                  <th className="p-4 font-semibold text-ink-900">
                    Pro <span className="ml-1 rounded-full border border-ink-950 bg-brand-500 px-2 py-0.5 text-[11px] text-onbrand">Most popular</span>
                  </th>
                  <th className="p-4 font-semibold text-ink-900">Business</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-950/15">
                {COMPARE.map(([label, ...cells]) => (
                  <tr key={label}>
                    <td className="p-4 font-medium text-ink-600">{label}</td>
                    {cells.map((c, i) => (
                      <td key={i} className="p-4 text-ink-900">
                        {c === "✓" ? <Check className="h-4 w-4 text-brand-600" /> : c === "-" ? <Minus className="h-4 w-4 text-ink-300" /> : c}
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
          <h2 className="font-display text-[34px] font-extrabold tracking-[-0.045em] text-ink-950 sm:text-[44px]">Questions hoteliers ask.</h2>
          <div className="mt-8 border-t border-ink-950/70">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-ink-950/70 py-5">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-950">
                  {q}
                  <span aria-hidden className="text-[20px] font-semibold text-brand-600 transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 pr-8 text-[15px] leading-relaxed text-ink-700">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
