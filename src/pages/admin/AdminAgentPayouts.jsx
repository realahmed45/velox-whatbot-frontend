/**
 * Admin → Agents → Payouts. Manual monthly payouts via Wise or bank transfer.
 * Only agents whose unpaid balance reaches the payout minimum are payable;
 * smaller balances roll over to next month.
 *   GET  /admin/agent-payouts → { minimum, payable[], rollingOver[] }
 *   POST /admin/agent-payouts/:consultantId/mark-paid { payoutReference }
 * "Download CSV" exports the payable list for Wise batch / bank transfers.
 */
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Banknote, CheckCircle2, Download, Loader2, RefreshCw } from "lucide-react";

const usd = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const details = (p) =>
  p.method === "wise"
    ? `Wise · ${p.wiseEmail || "no email"}`
    : p.method === "bank" || p.iban || p.accountNumber
      ? `Bank · ${[p.bankName, p.iban || p.accountNumber, p.swift].filter(Boolean).join(" · ") || "no details"}`
      : "No payout details yet";

function toCsv(rows) {
  const head = ["name", "email", "code", "country", "amount_usd", "method", "wise_email", "account_holder", "bank", "iban_or_account", "swift", "notes"];
  const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [r.fullName, r.email, r.code, r.country, r.balance.toFixed(2), r.payout.method, r.payout.wiseEmail, r.payout.accountName, r.payout.bankName, r.payout.iban || r.payout.accountNumber, r.payout.swift, r.payout.notes]
      .map(q)
      .join(","),
  );
  return [head.join(","), ...lines].join("\n");
}

export default function AdminAgentPayouts({ client }) {
  const [d, setD] = useState(null);
  const [busy, setBusy] = useState(null);

  const load = useCallback(async () => {
    try {
      const { data } = await client.get("/admin/agent-payouts");
      setD(data);
    } catch (e) {
      toast.error(e?.response?.data?.message || "Couldn't load payouts");
      setD({ minimum: 50, payable: [], rollingOver: [] });
    }
  }, [client]);

  useEffect(() => {
    load();
  }, [load]);

  const download = () => {
    const blob = new Blob([toCsv(d.payable)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `agent-payouts-${new Date().toISOString().slice(0, 7)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const markPaid = async (r) => {
    const ref = window.prompt(`Mark ${usd(r.balance)} paid to ${r.fullName}? Transfer reference (Wise / bank):`, "");
    if (ref === null) return;
    setBusy(String(r.consultantId));
    try {
      const { data } = await client.post(`/admin/agent-payouts/${r.consultantId}/mark-paid`, { payoutReference: ref });
      toast.success(`${usd(data.amount)} marked paid`);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Couldn't mark paid");
    } finally {
      setBusy(null);
    }
  };

  if (!d)
    return (
      <div className="card p-5">
        <Loader2 className="h-5 w-5 animate-spin text-ink-400" />
      </div>
    );

  const total = d.payable.reduce((n, r) => n + r.balance, 0);

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-950/20 px-4 py-3">
        <Banknote className="h-4 w-4 text-brand-600" strokeWidth={1.8} />
        <span className="text-sm font-bold text-ink-900">Payouts this month</span>
        <span className="text-xs text-ink-500">
          {d.payable.length} payable · {usd(total)} · minimum {usd(d.minimum)}
        </span>
        <div className="ml-auto flex gap-1.5">
          <button type="button" onClick={load} className="btn-secondary min-h-[36px] px-3 text-xs" aria-label="Refresh">
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={download} disabled={!d.payable.length} className="btn-secondary min-h-[36px] px-3 text-xs disabled:opacity-50">
            <Download className="h-3.5 w-3.5" /> CSV
          </button>
        </div>
      </div>
      {!d.payable.length ? (
        <p className="px-4 py-6 text-center text-sm text-ink-500">No agent has reached the {usd(d.minimum)} minimum yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-950/20 text-left text-[11px] uppercase tracking-wide text-ink-500">
                <th className="px-3 py-2.5">Agent</th>
                <th className="px-3 py-2.5">Owed</th>
                <th className="px-3 py-2.5">Pay to</th>
                <th className="px-3 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {d.payable.map((r) => (
                <tr key={String(r.consultantId)} className="border-b border-ink-950/10 align-top">
                  <td className="px-3 py-2.5">
                    <p className="font-semibold text-ink-900">{r.fullName}</p>
                    <p className="text-xs text-ink-500">
                      {r.code} · {r.email}
                    </p>
                  </td>
                  <td className="px-3 py-2.5 font-semibold tabular-nums">{usd(r.balance)}</td>
                  <td className="px-3 py-2.5 text-xs text-ink-700">{details(r.payout)}</td>
                  <td className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => markPaid(r)}
                      disabled={busy === String(r.consultantId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
                    >
                      {busy === String(r.consultantId) ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />} Mark paid
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {d.rollingOver.length > 0 && (
        <p className="border-t border-ink-950/10 px-4 py-2.5 text-xs text-ink-500">
          Rolling over to next month (under {usd(d.minimum)}):{" "}
          {d.rollingOver.map((r) => `${r.fullName || r.code} ${usd(r.balance)}`).join(" · ")}
        </p>
      )}
    </div>
  );
}
