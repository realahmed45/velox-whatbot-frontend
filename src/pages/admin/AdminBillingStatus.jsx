/**
 * Creem setup check at the top of the admin overview: test vs live, and which
 * Render env vars are still missing. Hidden once everything is set in live mode.
 */
import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, FlaskConical } from "lucide-react";

export default function AdminBillingStatus({ client }) {
  const [st, setSt] = useState(null);
  useEffect(() => {
    client
      .get("/admin/billing-status")
      .then(({ data }) => setSt(data.creem))
      .catch(() => {});
  }, [client]);
  if (!st) return null;
  const live = st.environment === "production";
  if (live && st.ready) return null;
  return (
    <div className={`mb-5 rounded-2xl p-4 ring-1 ${st.ready ? "bg-amber-50 ring-amber-600/15" : "bg-rose-50 ring-rose-600/15"}`}>
      <div className="flex items-center gap-2 text-sm font-semibold text-ink-900">
        {st.ready ? <FlaskConical className="h-4 w-4 text-amber-600" /> : <AlertTriangle className="h-4 w-4 text-rose-600" />}
        Creem payments: {live ? "LIVE" : "TEST MODE (sandbox)"}
        {st.ready && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
      </div>
      {st.missing.length > 0 ? (
        <p className="mt-1 text-[13px] text-ink-700">
          Missing on Render: <span className="font-mono">{st.missing.join(", ")}</span>
        </p>
      ) : (
        <p className="mt-1 text-[13px] text-ink-700">All keys set. Checkouts use Creem's sandbox until CREEM_ENV=production.</p>
      )}
    </div>
  );
}
