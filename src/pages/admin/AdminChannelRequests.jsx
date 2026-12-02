/**
 * Admin → Channels: booking sites hotels asked for that the team connects by
 * hand (Agoda, Vrbo, requested sites, Trip.com …). Connect it in WuBook, then
 * mark it live here; the hotel gets a bell notification.
 *   GET  /admin/channel-requests
 *   POST /admin/channel-requests { propertyId, ota, state: "live"|"error", message? }
 */
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Check, Loader2, RefreshCw, X } from "lucide-react";

export default function AdminChannelRequests({ client }) {
  const [rows, setRows] = useState(null);
  const [busy, setBusy] = useState(null);

  const load = useCallback(async () => {
    try {
      const { data } = await client.get("/admin/channel-requests");
      setRows(data.requests || []);
    } catch (e) {
      toast.error(e?.response?.data?.message || "Couldn't load channel requests");
      setRows([]);
    }
  }, [client]);

  useEffect(() => {
    load();
  }, [load]);

  const act = async (r, state) => {
    let message = "";
    if (state === "error") {
      message = window.prompt(`Tell the hotel why ${r.name} couldn't be connected (optional):`) || "";
    } else if (!window.confirm(`Mark ${r.name} as live for ${r.hotel}?`)) return;
    setBusy(`${r.propertyId}:${r.ota}`);
    try {
      await client.post("/admin/channel-requests", { propertyId: r.propertyId, ota: r.ota, state, message });
      toast.success(state === "live" ? `${r.name} marked live` : `${r.name} marked as not possible`);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Update failed");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="card p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink-900">Booking sites to connect</h3>
          <p className="text-xs text-ink-500">
            Connect each one in WuBook, then mark it live. Extra sites are $10/month add-ons; if one can't be connected, cancel that add-on in Creem.
          </p>
        </div>
        <button type="button" onClick={load} className="btn-secondary shrink-0" aria-label="Refresh">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>
      {rows === null ? (
        <Loader2 className="h-5 w-5 animate-spin text-ink-400" />
      ) : !rows.length ? (
        <p className="py-6 text-center text-sm text-ink-500">Nothing waiting. 🎉</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-500">
                <th className="py-2 pr-3">Hotel</th>
                <th className="py-2 pr-3">Site</th>
                <th className="py-2 pr-3">Their ID</th>
                <th className="py-2 pr-3">WuBook lcode</th>
                <th className="py-2 pr-3">Waiting since</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const k = `${r.propertyId}:${r.ota}`;
                return (
                  <tr key={k} className="border-t border-ink-100 align-top">
                    <td className="py-2.5 pr-3">
                      <p className="font-semibold text-ink-900">{r.hotel}</p>
                      <p className="text-xs text-ink-500">{r.ownerEmail}</p>
                    </td>
                    <td className="py-2.5 pr-3">
                      {r.name}
                      {r.core && <span className="ml-1.5 badge-gray">main site</span>}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-xs">{r.otaHotelId || "—"}</td>
                    <td className="py-2.5 pr-3 font-mono text-xs">{r.lcode || "—"}</td>
                    <td className="py-2.5 pr-3 text-xs text-ink-500">{r.since ? new Date(r.since).toLocaleString() : "—"}</td>
                    <td className="py-2.5">
                      <div className="flex justify-end gap-1.5">
                        <button type="button" disabled={busy === k} onClick={() => act(r, "live")} className="btn-primary min-h-[36px] px-3 text-xs">
                          {busy === k ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />} Live
                        </button>
                        <button type="button" disabled={busy === k} onClick={() => act(r, "error")} className="btn-secondary min-h-[36px] px-3 text-xs">
                          <X className="h-3.5 w-3.5" /> Can't
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
