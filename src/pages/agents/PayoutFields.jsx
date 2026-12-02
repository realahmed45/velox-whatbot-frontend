/**
 * PayoutFields — how an agent gets paid: Wise (email) or bank transfer
 * (IBAN / SWIFT). Shared by the join form and the agent profile.
 * `payout` = { method, wiseEmail, bankName, accountName, accountNumber, iban, notes }
 */
import { Banknote, Mail } from "lucide-react";

const INPUT =
  "block h-12 w-full rounded-xl border border-ink-950/80 bg-white px-4 text-[15px] text-ink-950 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";
const LABEL = "mb-1.5 block text-[13px] font-semibold text-ink-800";

const METHODS = [
  { key: "wise", label: "Wise", hint: "Paid to your Wise email", Icon: Mail },
  { key: "bank", label: "Bank transfer", hint: "IBAN / SWIFT", Icon: Banknote },
];

export default function PayoutFields({ payout, setP, className = "" }) {
  const method = payout.method || "";
  return (
    <div className={className}>
      <span className={LABEL}>How should we pay you?</span>
      <div role="radiogroup" aria-label="Payout method" className="grid grid-cols-2 gap-2">
        {METHODS.map(({ key, label, hint, Icon }) => {
          const on = method === key;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setP("method", key)}
              className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${on ? "border-ink-950 bg-ink-950 text-white" : "border-ink-950 bg-white hover:bg-peach"}`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="min-w-0">
                <span className="block text-[14px] font-semibold">{label}</span>
                <span className={`block text-[12px] ${on ? "text-white/70" : "text-ink-500"}`}>{hint}</span>
              </span>
            </button>
          );
        })}
      </div>

      {method === "wise" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className={LABEL}>Wise email</span>
            <input className={INPUT} type="email" value={payout.wiseEmail || ""} onChange={(e) => setP("wiseEmail", e.target.value)} placeholder="The email on your Wise account" autoComplete="email" />
          </label>
          <label className="sm:col-span-2">
            <span className={LABEL}>Name on the Wise account</span>
            <input className={INPUT} value={payout.accountName || ""} onChange={(e) => setP("accountName", e.target.value)} />
          </label>
        </div>
      )}

      {method === "bank" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label>
            <span className={LABEL}>Account holder</span>
            <input className={INPUT} value={payout.accountName || ""} onChange={(e) => setP("accountName", e.target.value)} />
          </label>
          <label>
            <span className={LABEL}>Bank name</span>
            <input className={INPUT} value={payout.bankName || ""} onChange={(e) => setP("bankName", e.target.value)} placeholder="Your bank" />
          </label>
          <label>
            <span className={LABEL}>IBAN or account number</span>
            <input className={`${INPUT} uppercase`} value={payout.iban || ""} onChange={(e) => setP("iban", e.target.value)} placeholder="e.g. GB33 BUKB 2020 1555 5555 55" />
          </label>
          <label>
            <span className={LABEL}>SWIFT / BIC</span>
            <input className={`${INPUT} uppercase`} value={payout.swift || ""} onChange={(e) => setP("swift", e.target.value)} placeholder="e.g. BUKBGB22" />
          </label>
        </div>
      )}

      {method && (
        <label className="mt-4 block">
          <span className={LABEL}>Notes</span>
          <input className={INPUT} value={payout.notes || ""} onChange={(e) => setP("notes", e.target.value)} placeholder="Anything we should know about paying you" />
        </label>
      )}
    </div>
  );
}
