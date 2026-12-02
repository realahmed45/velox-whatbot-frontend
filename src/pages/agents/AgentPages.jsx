/**
 * The agent program pages (inside AgentLayout, data from the Outlet context):
 *   AgentOverview  — the agent code key-card, share link, KPIs, recent hotels
 *   AgentHotels    — every hotel attributed to the agent
 *   AgentEarnings  — commission ledger, paid monthly via Wise or bank transfer
 * Pending agents (review first) see an "under review" card instead of a code.
 *   AgentProfile   — profile + payout details (PUT /consultants/me)
 */
import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ArrowRight, Building2, Check, Clock, Copy, Link2, Loader2, Save, Share2 } from "lucide-react";
import { AGENT_DEAL, AGENT_MINIMUM_LABEL } from "@/config/agentProgram";
import PayoutFields from "./PayoutFields";
import api from "@/services/api";
import PasswordCard from "@/components/auth/PasswordCard";
import { HEARD_FROM, LANGUAGES, REACH, countries, countryName, money, shareLink, totals } from "./agentShared";

const INPUT =
  "block h-12 w-full rounded-xl border border-ink-950/80 bg-white px-4 text-[15px] text-ink-950 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";
const LABEL = "mb-1.5 block text-[13px] font-semibold text-ink-800";
const CARD = "rounded-[20px] border border-ink-950 bg-white";

const PLAN = { hotel_starter: "Starter", hotel_pro: "Pro", hotel_business: "Business", hotel_free: "Launch", free: "No plan yet" };
const STATUS = {
  active: ["Active", "bg-emerald-100 text-emerald-800"],
  trialing: ["Trial", "bg-brand-100 text-brand-700"],
  past_due: ["Payment due", "bg-amber-100 text-amber-800"],
  cancelled: ["Cancelled", "bg-ink-100 text-ink-600"],
};
const fmtDate = (d) => (d ? new Date(d).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "—");

function Title({ kicker, children, sub }) {
  return (
    <div className="mb-6">
      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-600">{kicker}</p>
      <h1 className="mt-2 font-display text-[32px] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-[44px]">{children}</h1>
      {sub && <p className="mt-2 max-w-xl text-[15px] text-ink-600">{sub}</p>}
    </div>
  );
}

async function copy(text, what) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} copied`);
  } catch {
    toast.error("Couldn't copy. Select it and copy by hand.");
  }
}

function StatusPill({ status }) {
  const [label, cls] = STATUS[status] || ["Not started", "bg-ink-100 text-ink-600"];
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-semibold ${cls}`}>{label}</span>;
}

/* ── Overview ─────────────────────────────────────────────────────────── */
/** Review first: shown until an admin approves the agent (or if suspended). */
function NotApproved({ consultant }) {
  const suspended = consultant.status === "suspended";
  const first = (consultant.fullName || "").split(" ")[0];
  return (
    <div>
      <Title kicker="Agent overview">{suspended ? "Your agent account is paused." : `Thanks, ${first || "there"}. We're reviewing your application.`}</Title>
      <div className={`${CARD} max-w-2xl p-6 sm:p-8`}>
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach text-brand-600">
          <Clock className="h-6 w-6" />
        </span>
        {suspended ? (
          <p className="mt-4 text-[15px] text-ink-700">
            Your code is switched off for now{consultant.suspendedReason ? `: ${consultant.suspendedReason}` : "."} Questions? Write to us from the Help tab.
          </p>
        ) : (
          <>
            <p className="mt-4 text-[15px] text-ink-700">
              We review every application within a day or two. As soon as you're approved, we email you your agent code and
              personal link, and they appear right here.
            </p>
            <ul className="mt-5 space-y-2 text-[14px] text-ink-700">
              {[
                "Meanwhile, check your profile and payout details.",
                `You'll earn ${AGENT_DEAL}.`,
                `Paid monthly via Wise or bank transfer, from ${AGENT_MINIMUM_LABEL}.`,
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {t}
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to="/agent/profile" className="inline-flex h-11 items-center rounded-full bg-ink-950 px-5 text-[14px] font-semibold text-white">
            Check my details
          </Link>
          <Link to="/agent/help" className="inline-flex h-11 items-center rounded-full border-[1.5px] border-ink-950 px-5 text-[14px] font-semibold">
            Ask a question
          </Link>
          <Link to="/agents/terms" className="inline-flex h-11 items-center px-3 text-[14px] font-semibold text-brand-600 hover:underline">
            Agent Terms
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AgentOverview() {
  const { consultant, stats, hotels } = useOutletContext();
  if (consultant.status !== "approved" || !consultant.code) return <NotApproved consultant={consultant} />;
  const t = totals(stats);
  const link = shareLink(consultant.code);
  const first = (consultant.fullName || "").split(" ")[0];
  const share = async () => {
    const text = `Try Botlify, the AI channel manager for hotels. Use my agent code ${consultant.code}: ${link}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Botlify", text, url: link });
        return;
      } catch {
        /* cancelled */
      }
    }
    copy(text, "Invite message");
  };

  const kpis = [
    ["Hotels signed", stats?.hotelsSigned ?? 0, "bg-white"],
    ["Active hotels", stats?.activeHotels ?? 0, "bg-peach"],
    ["Earned", money(t.earned), "bg-white"],
    ["Waiting to be paid", money(t.pending), "bg-brand-500"],
  ];

  return (
    <div>
      <Title kicker="Agent overview">Hi {first || "there"}, here's your code.</Title>

      {/* The agent code, as a room key card */}
      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="relative">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] bg-ink-950" />
          <div className="relative overflow-hidden rounded-[24px] border border-ink-950 bg-brand-500 p-6 sm:p-8">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/20" />
            <div className="relative flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.18em] text-ink-950">
              <span>Your agent code</span>
              <span className="rounded-full bg-ink-950 px-2.5 py-1 text-[10.5px] text-white">{consultant.status === "approved" ? "Active" : consultant.status}</span>
            </div>
            <div className="relative mt-6 break-all font-display text-[44px] font-extrabold leading-none tracking-[-0.03em] text-ink-950 sm:text-[64px]">{consultant.code}</div>
            <p className="relative mt-3 max-w-sm text-[14px] text-ink-950/80">Hotels enter this code when they set up Botlify, or sign up with your link. Either way, they're yours.</p>
            <div className="relative mt-6 flex flex-wrap gap-2">
              <button type="button" onClick={() => copy(consultant.code, "Code")} className="inline-flex h-11 items-center gap-2 rounded-full bg-ink-950 px-5 text-[14px] font-semibold text-white hover:-translate-y-0.5">
                <Copy className="h-4 w-4" /> Copy code
              </button>
              <button type="button" onClick={share} className="inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] border-ink-950 px-5 text-[14px] font-semibold text-ink-950 hover:bg-ink-950 hover:text-white">
                <Share2 className="h-4 w-4" /> Share invite
              </button>
            </div>
          </div>
        </motion.div>

        <div className={`${CARD} flex flex-col p-6`}>
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-ink-500">Your signup link</p>
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-ink-950/80 bg-cream px-3 py-2.5">
            <Link2 className="h-4 w-4 shrink-0 text-brand-600" />
            <span className="min-w-0 flex-1 truncate font-mono text-[13px]">{link}</span>
            <button type="button" onClick={() => copy(link, "Link")} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg hover:bg-peach" aria-label="Copy link">
              <Copy className="h-4 w-4" />
            </button>
          </div>
          <ol className="mt-5 space-y-3 text-[14px] text-ink-700">
            {["Send the link (or your code) to a hotel.", "They sign up and pick a plan; your code is saved on their account.", `You earn ${AGENT_DEAL}.`].map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink-950 text-[12px] font-bold">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map(([label, value, bg], i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }} className={`rounded-[20px] border border-ink-950 p-4 sm:p-5 ${bg}`}>
            <p className={`text-[12.5px] font-semibold ${bg === "bg-brand-500" ? "text-ink-950" : "text-ink-500"}`}>{label}</p>
            <p className="mt-2 font-display text-[28px] font-extrabold tracking-[-0.04em] sm:text-[36px]">{value}</p>
          </motion.div>
        ))}
      </div>

      <div className={`${CARD} mt-6 p-5 sm:p-6`}>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[22px] font-extrabold tracking-[-0.03em]">Latest hotels</h2>
          <Link to="/agent/hotels" className="inline-flex items-center gap-1 text-[14px] font-semibold text-brand-600 hover:underline">
            All hotels <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {hotels.length ? (
          <ul className="mt-4 divide-y divide-ink-950/15">
            {hotels.slice(0, 5).map((h) => (
              <li key={h.id} className="flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-peach">
                  <Building2 className="h-5 w-5 text-brand-600" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{h.name}</span>
                  <span className="block truncate text-[13px] text-ink-500">{h.city || "—"} · joined {fmtDate(h.attributedAt)}</span>
                </span>
                <StatusPill status={h.status} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-xl bg-cream px-4 py-6 text-center text-[14px] text-ink-600">No hotels yet. Share your code to sign your first one.</p>
        )}
      </div>
    </div>
  );
}

/* ── Hotels ───────────────────────────────────────────────────────────── */
export function AgentHotels() {
  const { hotels } = useOutletContext();
  return (
    <div>
      <Title kicker="Your hotels" sub={`Every hotel that joined with your code. Your share is ${AGENT_DEAL}.`}>
        {hotels.length} hotel{hotels.length === 1 ? "" : "s"} signed
      </Title>
      {hotels.length === 0 ? (
        <div className={`${CARD} p-10 text-center text-[15px] text-ink-600`}>No hotels yet. Share your agent code to get started.</div>
      ) : (
        <>
          {/* cards on phones */}
          <ul className="space-y-3 sm:hidden">
            {hotels.map((h) => (
              <li key={h.id} className={`${CARD} p-4`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{h.name}</p>
                    <p className="text-[13px] text-ink-500">{h.city || "—"}</p>
                  </div>
                  <StatusPill status={h.status} />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-[12.5px]">
                  <div>
                    <p className="text-ink-500">Plan</p>
                    <p className="font-semibold">{PLAN[h.plan] || h.plan}</p>
                  </div>
                  <div>
                    <p className="text-ink-500">Joined</p>
                    <p className="font-semibold">{fmtDate(h.attributedAt)}</p>
                  </div>
                  <div>
                    <p className="text-ink-500">Your share</p>
                    <p className="font-semibold text-brand-600">{money(h.commission)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {/* table from tablet up */}
          <div className={`${CARD} hidden overflow-x-auto sm:block`}>
            <table className="w-full min-w-[640px] text-left text-[14px]">
              <thead>
                <tr className="border-b border-ink-950 text-[12px] font-bold uppercase tracking-[0.12em] text-ink-500">
                  <th className="px-5 py-3">Hotel</th>
                  <th className="px-5 py-3">Location</th>
                  <th className="px-5 py-3">Plan</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Joined</th>
                  <th className="px-5 py-3 text-right">Your share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-950/15">
                {hotels.map((h) => (
                  <tr key={h.id} className="transition-colors hover:bg-cream">
                    <td className="px-5 py-4 font-semibold">{h.name}</td>
                    <td className="px-5 py-4 text-ink-600">{h.city || "—"}</td>
                    <td className="px-5 py-4">{PLAN[h.plan] || h.plan}</td>
                    <td className="px-5 py-4">
                      <StatusPill status={h.status} />
                    </td>
                    <td className="px-5 py-4 text-ink-600">{fmtDate(h.attributedAt)}</td>
                    <td className="px-5 py-4 text-right font-semibold text-brand-600">{money(h.commission)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

/* ── Earnings ─────────────────────────────────────────────────────────── */
const ENTRY = {
  accrued: ["Earned", "bg-brand-100 text-brand-700"],
  verified: ["Ready to pay", "bg-amber-100 text-amber-800"],
  invoiced: ["Ready to pay", "bg-amber-100 text-amber-800"],
  paid: ["Paid", "bg-emerald-100 text-emerald-800"],
  void: ["Cancelled", "bg-ink-100 text-ink-500"],
};
export function AgentEarnings() {
  const { stats, entries } = useOutletContext();
  const t = totals(stats);
  return (
    <div>
      <Title kicker="Earnings" sub={`Paid at the start of every month via Wise or bank transfer, once your balance reaches ${AGENT_MINIMUM_LABEL}. Smaller balances roll over to the next month.`}>
        {money(t.earned)} earned
      </Title>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          ["Total earned", money(t.earned), "bg-white"],
          ["Waiting to be paid", money(t.pending), "bg-brand-500"],
          ["Paid to you", money(t.paid), "bg-peach"],
        ].map(([l, v, bg]) => (
          <div key={l} className={`rounded-[20px] border border-ink-950 p-5 ${bg}`}>
            <p className={`text-[12.5px] font-semibold ${bg === "bg-brand-500" ? "text-ink-950" : "text-ink-500"}`}>{l}</p>
            <p className="mt-2 font-display text-[34px] font-extrabold tracking-[-0.04em]">{v}</p>
          </div>
        ))}
      </div>
      <div className={`${CARD} mt-6`}>
        <h2 className="border-b border-ink-950 px-5 py-4 font-display text-[20px] font-extrabold tracking-[-0.03em]">Commission history</h2>
        {entries.length === 0 ? (
          <p className="px-5 py-10 text-center text-[14px] text-ink-600">Nothing yet. Your share appears here as soon as a hotel you signed pays Botlify.</p>
        ) : (
          <ul className="divide-y divide-ink-950/15">
            {entries.map((e) => {
              const [label, cls] = ENTRY[e.status] || [e.status, "bg-ink-100 text-ink-600"];
              return (
                <li key={e._id} className="flex flex-wrap items-center gap-3 px-5 py-4">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{e.workspaceId?.name || "Hotel"}</span>
                    <span className="block text-[13px] text-ink-500">
                      {e.period || fmtDate(e.createdAt)} · {e.revenueType === "saas" ? "Plan payment" : "Revenue"}
                    </span>
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${cls}`}>{label}</span>
                  <span className="w-24 text-right font-display text-[18px] font-extrabold">{money(e.amount, e.currency)}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ── Profile & payouts ────────────────────────────────────────────────── */
export function AgentProfile() {
  const { consultant, setConsultant } = useOutletContext();
  const [f, setF] = useState(() => ({
    fullName: consultant.fullName || "",
    phone: consultant.phone || "",
    country: consultant.country || "",
    city: consultant.city || "",
    companyName: consultant.companyName || "",
    languages: consultant.languages || [],
    expectedHotels: consultant.expectedHotels || 0,
    heardFrom: consultant.heardFrom || "",
    payout: {
      method: consultant.payout?.method || (consultant.payout?.iban || consultant.payout?.accountNumber ? "bank" : ""),
      wiseEmail: consultant.payout?.wiseEmail || "",
      bankName: consultant.payout?.bankName || "",
      accountName: consultant.payout?.accountName || "",
      accountNumber: consultant.payout?.accountNumber || "",
      iban: consultant.payout?.iban || "",
      swift: consultant.payout?.swift || "",
      notes: consultant.payout?.notes || "",
    },
  }));
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const setP = (k, v) => setF((x) => ({ ...x, payout: { ...x.payout, [k]: v } }));

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await api.put("/consultants/me", f);
      setConsultant(data.consultant);
      toast.success("Saved");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Couldn't save.");
    } finally {
      setBusy(false);
    }
  };

  const countryKnown = countries().some((c) => c.code === f.country);

  return (
    <form onSubmit={save}>
      <Title kicker="Profile & payouts">Your details</Title>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="font-display text-[20px] font-extrabold tracking-[-0.03em]">About you</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className={LABEL}>Full name</span>
              <input className={INPUT} value={f.fullName} onChange={(e) => set("fullName", e.target.value)} />
            </label>
            <label>
              <span className={LABEL}>Phone</span>
              <input className={INPUT} type="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
            </label>
            <label>
              <span className={LABEL}>Country</span>
              <select className={INPUT} value={f.country} onChange={(e) => set("country", e.target.value)}>
                {!f.country && <option value="">Choose your country</option>}
                {f.country && !countryKnown && <option value={f.country}>{countryName(f.country)}</option>}
                {countries().map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className={LABEL}>City</span>
              <input className={INPUT} value={f.city} onChange={(e) => set("city", e.target.value)} />
            </label>
            <label>
              <span className={LABEL}>Company / agency</span>
              <input className={INPUT} value={f.companyName} onChange={(e) => set("companyName", e.target.value)} />
            </label>
            <div className="sm:col-span-2">
              <span className={LABEL}>Languages</span>
              <div className="flex flex-wrap gap-2">
                {[...new Set([...LANGUAGES, ...f.languages])].map((l) => {
                  const on = f.languages.includes(l);
                  return (
                    <button key={l} type="button" aria-pressed={on} onClick={() => set("languages", on ? f.languages.filter((x) => x !== l) : [...f.languages, l])} className={`h-9 rounded-full border px-3.5 text-[13px] font-medium ${on ? "border-brand-500 bg-brand-500 text-onbrand" : "border-ink-950 bg-white hover:bg-peach"}`}>
                      {on && <Check className="-ml-0.5 mr-1 inline h-3.5 w-3.5" />}
                      {l}
                    </button>
                  );
                })}
              </div>
            </div>
            <label>
              <span className={LABEL}>Hotels you can reach</span>
              <select className={INPUT} value={f.expectedHotels} onChange={(e) => set("expectedHotels", Number(e.target.value))}>
                <option value={0}>Not sure</option>
                {REACH.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className={LABEL}>How you heard about us</span>
              <select className={INPUT} value={f.heardFrom} onChange={(e) => set("heardFrom", e.target.value)}>
                <option value="">—</option>
                {[...new Set([...HEARD_FROM, f.heardFrom].filter(Boolean))].map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="font-display text-[20px] font-extrabold tracking-[-0.03em]">Payout details</h2>
          <p className="mt-1 text-[13.5px] text-ink-600">
            Where the Botlify team sends your commission each month, once your balance reaches {AGENT_MINIMUM_LABEL}.
          </p>
          <PayoutFields payout={f.payout} setP={setP} className="mt-4" />
        </section>
      </div>
      <div className="sticky bottom-20 mt-6 flex justify-end sm:bottom-4">
        <button type="submit" disabled={busy} className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-500 px-6 text-[15px] font-semibold text-onbrand shadow-[6px_6px_0_0_#111111] transition-transform hover:-translate-y-0.5 disabled:opacity-60">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save changes
        </button>
      </div>
    </form>
  );
}

/** Profile page = details form + sign-in / password (kept outside the form: its own submit). */
export function AgentProfilePage() {
  return (
    <div>
      <AgentProfile />
      <PasswordCard className="mt-6" />
    </div>
  );
}
