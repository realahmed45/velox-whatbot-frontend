/**
 * Onboarding pricing — the plan picker shown BEFORE the hotel is set up.
 * Three plans (Starter · Pro · Business), each a Creem checkout with a 3-day
 * trial and card upfront. Creem returns to /onboarding/hotel to set the hotel up.
 * `?plan=hotel_pro&cycle=annual` (carried from the public pricing page through
 * signup) goes straight to checkout.
 */
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import api from "@/services/api";
import { useAuthStore } from "@/store/authStore";
import { useWorkspaceStore } from "@/store/workspaceStore";
import { Reveal } from "@/components/fx";
import PlanGrid, { usePlans } from "@/components/billing/PlanGrid";

export default function OnboardingPricingPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const planHint = params.get("plan");
  const cycleHint = params.get("cycle") === "annual" ? "annual" : "monthly";
  const { activeWorkspace, user, setActiveWorkspace } = useAuthStore();
  const { fetchWorkspace } = useWorkspaceStore();
  const [busy, setBusy] = useState(null);
  const { freePlan } = usePlans();
  const [wsReady, setWsReady] = useState(!!activeWorkspace);
  const autoTried = useRef(false);

  // A brand-new owner has no workspace yet; checkout is workspace-scoped.
  useEffect(() => {
    if (activeWorkspace) {
      fetchWorkspace(activeWorkspace);
      setWsReady(true);
      return;
    }
    api
      .post("/workspaces/ensure", { name: user?.name ? `${user.name}'s Hotel` : undefined })
      .then(({ data }) => {
        setActiveWorkspace(data.workspace._id);
        fetchWorkspace(data.workspace._id);
        setWsReady(true);
      })
      .catch(() => setWsReady(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeWorkspace]);

  const startCheckout = async (planKey, cycle) => {
    setBusy(planKey);
    try {
      const { data } = await api.post("/billing/creem/checkout", { plan: planKey, billingCycle: cycle });
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("No checkout URL");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't start checkout. Please try again.");
      setBusy(null);
    }
  };

  // Chosen on the public pricing page → straight to checkout.
  useEffect(() => {
    if (!wsReady || autoTried.current || !planHint) return;
    if (!["hotel_starter", "hotel_pro", "hotel_business"].includes(planHint)) return;
    autoTried.current = true;
    startCheckout(planHint, cycleHint);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wsReady, planHint]);

  return (
    <div className="px-4 py-8 text-ink-950 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <button
          onClick={() => navigate("/onboarding/hotel")}
          className="group mb-4 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-ink-600 transition-colors hover:text-ink-950"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-500 ease-spring group-hover:-translate-x-1" />
          Back
        </button>

        <Reveal className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink-900/[0.04] px-3.5 py-1.5 text-xs font-semibold text-ink-800 border border-ink-950">
            <Sparkles className="h-3.5 w-3.5 text-brand-600" /> Choose your plan
          </span>
          <h1 className="mt-5 font-display text-[34px] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink-950 sm:text-6xl">
            Pick the plan that <span className="pr-1 font-serif font-normal italic text-sunset">fits</span> your hotel
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] text-ink-600">
            Every plan syncs your booking sites and lets your AI answer guests in their inbox. Choose by the number of rooms.
            3-day free trial, no per-booking fees.
          </p>
        </Reveal>

        <PlanGrid onPick={(p, cycle) => startCheckout(p.key, cycle)} busyKey={busy} currentCycle={cycleHint} />

        {freePlan && (
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 rounded-2xl border border-ink-950 bg-white px-5 py-5 text-center sm:flex-row sm:text-left">
            <div className="min-w-0 flex-1">
              <p className="font-display text-[17px] font-semibold text-ink-950">Just trying it out?</p>
              <p className="text-sm text-ink-600">Start on the free plan. No card needed; pick a paid plan later.</p>
            </div>
            <button
              type="button"
              disabled={!!busy}
              onClick={() => startCheckout("hotel_free", "monthly")}
              className="btn-secondary min-h-[44px] shrink-0 px-5"
            >
              {busy === "hotel_free" ? "Starting…" : "Start free"}
            </button>
          </div>
        )}

        <p className="mt-8 flex items-center justify-center gap-1.5 text-center text-[11px] text-ink-500">
          <ShieldCheck className="h-3 w-3 shrink-0" />
          Secure checkout by Creem · cancel any time before the trial ends and you pay nothing
        </p>
      </div>
    </div>
  );
}
