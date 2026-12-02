/**
 * Admin → Channels → Beds24. Every hotel lives in the ONE Botlify Beds24
 * account, so hotels never see Beds24: the admin creates the property there,
 * then links it to the hotel's Botlify account here. Linking imports the rooms
 * and every current and future booking.
 *   GET  /admin/beds24/properties
 *   POST /admin/beds24/link    { workspaceId, beds24PropertyId }
 *   POST /admin/beds24/resync  { beds24PropertyId }
 */
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Copy, Link2, Loader2, RefreshCw } from "lucide-react";

export default function AdminBeds24({ client }) {
  const [d, setD] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [pick, setPick] = useState({}); // beds24Id → workspaceId
  const [busy, setBusy] = useState(null);

  const load = useCallback(async () => {
    try {
      const { data } = await client.get("/admin/beds24/properties");
      setD(data);
      setHotels((data.accounts || []).map((h) => ({ id: h.id, name: h.email ? `${h.name} (${h.email})` : h.name })));
    } catch (e) {
      toast.error(e?.response?.data?.message || "Couldn't load Beds24");
      setD({ configured: false, properties: [] });
    }
  }, [client]);

  useEffect(() => {
    load();
  }, [load]);

  const link = async (p) => {
    const workspaceId = pick[p.beds24Id];
    if (!workspaceId) return toast.error("Choose the hotel's Botlify account first");
    setBusy(p.beds24Id);
    try {
      const { data } = await client.post("/admin/beds24/link", { workspaceId, beds24PropertyId: p.beds24Id });
      toast.success(`${data.hotel}: ${data.rooms} room types and ${data.bookings?.ingested ?? 0} bookings imported`, { duration: 7000 });
      if (data.retiredManualRooms) toast(`${data.retiredManualRooms} hand-made room(s) in Botlify were hidden because they aren't in Beds24.`, { duration: 9000 });
      load();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Link failed");
    } finally {
      setBusy(null);
    }
  };

  const resync = async (p) => {
    setBusy(p.beds24Id);
    try {
      const { data } = await client.post("/admin/beds24/resync", { beds24PropertyId: p.beds24Id });
      toast.success(`Resynced: ${data.rooms} room types, ${data.bookings?.ingested ?? 0} bookings${data.bookings?.failed ? `, ${data.bookings.failed} failed` : ""}`);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Resync failed");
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

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-950/20 px-4 py-3">
        <Link2 className="h-4 w-4 text-brand-600" strokeWidth={1.8} />
        <span className="text-sm font-bold text-ink-900">Beds24 properties</span>
        <span className="text-xs text-ink-500">Create the hotel in Beds24, then link it to its Botlify account here.</span>
        <button type="button" onClick={load} className="btn-secondary ml-auto min-h-[36px] px-3 text-xs" aria-label="Refresh">
          <RefreshCw className="h-3.5 w-3.5" />
        </button>
      </div>

      {!d.configured ? (
        <p className="px-4 py-6 text-sm text-ink-600">
          Beds24 isn't connected yet. Add <code>BEDS24_REFRESH_TOKEN</code> (or a fresh <code>BEDS24_INVITE_CODE</code>) in Render, then reload.
        </p>
      ) : (
        <>
          {d.webhookUrl && (
            <div className="flex flex-wrap items-center gap-2 border-b border-ink-950/10 bg-cream/60 px-4 py-2.5 text-xs text-ink-700">
              <span className="font-semibold">Webhook URL for Beds24 support:</span>
              <code className="min-w-0 flex-1 truncate">{d.webhookUrl}</code>
              <button
                type="button"
                className="btn-ghost px-2 py-1"
                onClick={() => navigator.clipboard.writeText(d.webhookUrl).then(() => toast.success("Copied"))}
                aria-label="Copy webhook URL"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
          {!d.properties.length ? (
            <p className="px-4 py-6 text-center text-sm text-ink-500">No properties in the Beds24 account yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-950/20 text-left text-[11px] uppercase tracking-wide text-ink-500">
                    <th className="px-3 py-2.5">Beds24 property</th>
                    <th className="px-3 py-2.5">Rooms</th>
                    <th className="px-3 py-2.5">Botlify hotel</th>
                    <th className="px-3 py-2.5" />
                  </tr>
                </thead>
                <tbody>
                  {d.properties.map((p) => (
                    <tr key={p.beds24Id} className="border-b border-ink-950/10 align-top">
                      <td className="px-3 py-2.5">
                        <p className="font-semibold text-ink-900">{p.name || "Unnamed"}</p>
                        <p className="text-xs text-ink-500">
                          #{p.beds24Id} · {[p.city, p.country].filter(Boolean).join(", ")} {p.currency}
                        </p>
                      </td>
                      <td className="px-3 py-2.5 text-xs">
                        {p.rooms} types · {p.units} rooms
                      </td>
                      <td className="px-3 py-2.5">
                        {p.linked ? (
                          <div className="text-xs">
                            <p className="font-semibold text-emerald-700">Linked: {p.linked.hotel}</p>
                            <p className="text-ink-500">
                              {p.linked.connectedOtas?.length ? p.linked.connectedOtas.join(", ") : "no sites reported yet"}
                              {p.linked.lastSyncAt ? ` · synced ${new Date(p.linked.lastSyncAt).toLocaleString()}` : ""}
                            </p>
                            {p.linked.lastError && <p className="font-semibold text-rose-600">{p.linked.lastError}</p>}
                          </div>
                        ) : (
                          <select className="input py-2 text-xs" value={pick[p.beds24Id] || ""} onChange={(e) => setPick({ ...pick, [p.beds24Id]: e.target.value })}>
                            <option value="">Choose the hotel's account…</option>
                            {hotels.map((h) => (
                              <option key={h.id} value={h.id}>
                                {h.name}
                              </option>
                            ))}
                          </select>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {p.linked ? (
                          <button type="button" disabled={busy === p.beds24Id} onClick={() => resync(p)} className="btn-secondary min-h-[36px] px-3 text-xs">
                            {busy === p.beds24Id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />} Resync now
                          </button>
                        ) : (
                          <button type="button" disabled={busy === p.beds24Id} onClick={() => link(p)} className="btn-primary min-h-[36px] px-3 text-xs">
                            {busy === p.beds24Id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Link2 className="h-3.5 w-3.5" />} Link + import
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
