/**
 * Listings — brand-new hotels we're getting onto Booking.com / Airbnb /
 * Expedia / Agoda. "Do it for me" requests come first. The team opens the
 * listing pack (every field, copy-ready), does the setup with the hotel, then
 * updates each site's status here — the hotel gets a notification.
 */
import { useCallback, useEffect, useState } from "react";
import { ClipboardCopy, FileText, Loader2, X } from "lucide-react";
import toast from "react-hot-toast";

const OTA = { booking_com: "Booking.com", airbnb: "Airbnb", expedia: "Expedia", agoda: "Agoda" };
const SITE_STATES = ["not_started", "account_created", "submitted", "live", "connected"];
const ASSIST = ["none", "requested", "in_progress", "done"];
const label = (s) => s.replace(/_/g, " ");

export default function AdminListings({ client }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [onlyAssisted, setOnlyAssisted] = useState(false);
  const [pack, setPack] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await client.get(`/admin/listings${onlyAssisted ? "?assisted=1" : ""}`);
      setRows(data.listings || []);
    } catch {
      toast.error("Couldn't load listings");
    } finally {
      setLoading(false);
    }
  }, [client, onlyAssisted]);

  useEffect(() => {
    load();
  }, [load]);

  const patch = async (id, body) => {
    try {
      await client.patch(`/admin/listings/${id}`, body);
      toast.success("Updated");
      load();
    } catch {
      toast.error("Update failed");
    }
  };

  const openPack = async (id) => {
    try {
      const { data } = await client.get(`/admin/listings/${id}/pack`);
      setPack(data.pack);
    } catch {
      toast.error("Couldn't load the pack");
    }
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink-950">New hotels getting listed</h3>
          <p className="text-[13px] text-ink-500">Hotels using “Get listed”. Requests for done-for-you setup are marked.</p>
        </div>
        <label className="flex items-center gap-2 text-[13px] text-ink-700">
          <input type="checkbox" checked={onlyAssisted} onChange={(e) => setOnlyAssisted(e.target.checked)} />
          Only open setup requests
        </label>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="h-5 w-5 animate-spin text-ink-400" />
        </div>
      ) : !rows.length ? (
        <p className="py-10 text-center text-sm text-ink-500">No hotels in the listing flow yet.</p>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r._id} className="card p-4">
              <div className="flex flex-wrap items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-ink-900">
                    {r.propertyName}{" "}
                    <span className="font-normal text-ink-500">{[r.city, r.country].filter(Boolean).join(", ")}</span>
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-ink-600">
                    {r.business?.ownerName || "-"} · {r.business?.contactEmail || "-"} · {r.business?.contactPhone || "-"}
                  </div>
                  {r.assisted?.status && r.assisted.status !== "none" && (
                    <div className="mt-1 text-[12.5px] text-ink-700">
                      <span className="badge-brand mr-1.5">Done-for-you: {label(r.assisted.status)}</span>
                      {r.assisted.preferredTime && <>Preferred time: {r.assisted.preferredTime}</>}
                      {r.assisted.requestedAt && <> · requested {new Date(r.assisted.requestedAt).toLocaleDateString()}</>}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-ink-500">Readiness {r.readiness?.overall ?? 0}%</span>
                  <button className="btn-secondary !py-1.5 text-[13px]" onClick={() => openPack(r._id)}>
                    <FileText className="h-4 w-4" /> Listing pack
                  </button>
                  <select
                    className="input !w-auto !py-1.5 text-[13px]"
                    value={r.assisted?.status || "none"}
                    onChange={(e) => patch(r._id, { assistedStatus: e.target.value })}
                  >
                    {ASSIST.map((a) => (
                      <option key={a} value={a}>
                        Setup: {label(a)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {(r.targets || []).map((ota) => {
                  const site = (r.sites || []).find((s) => s.ota === ota) || { status: "not_started" };
                  const rd = r.readiness?.sites?.find((s) => s.ota === ota);
                  return (
                    <div key={ota} className="rounded-xl bg-white/70 p-2.5 ring-1 ring-ink-900/[0.06]">
                      <div className="flex items-center justify-between text-[12.5px]">
                        <span className="font-semibold text-ink-900">{OTA[ota]}</span>
                        <span className="text-ink-500">{rd?.score ?? 0}%</span>
                      </div>
                      <select
                        className="input mt-1.5 !py-1 text-[12.5px]"
                        value={site.status}
                        onChange={(e) => patch(r._id, { site: { ota, status: e.target.value } })}
                      >
                        {SITE_STATES.map((s) => (
                          <option key={s} value={s}>
                            {label(s)}
                          </option>
                        ))}
                      </select>
                      {site.otaHotelId && <div className="mt-1 font-mono text-[11.5px] text-ink-600">ID {site.otaHotelId}</div>}
                      {site.note && <div className="mt-1 text-[11.5px] text-amber-700">{site.note}</div>}
                    </div>
                  );
                })}
              </div>

              <textarea
                className="textarea mt-3 min-h-[60px] text-[13px]"
                defaultValue={r.assisted?.adminNotes || ""}
                placeholder="Team notes (only visible here)"
                onBlur={(e) => e.target.value !== (r.assisted?.adminNotes || "") && patch(r._id, { adminNotes: e.target.value })}
              />
            </div>
          ))}
        </div>
      )}

      {pack && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-night-950/40 p-4 backdrop-blur-md" onClick={() => setPack(null)}>
          <div className="glass-strong flex max-h-[85vh] w-full max-w-3xl flex-col rounded-3xl p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center gap-2">
              <h3 className="flex-1 font-display text-lg font-semibold">Listing pack</h3>
              <button
                className="btn-secondary !py-1.5 text-[13px]"
                onClick={() => navigator.clipboard.writeText(pack).then(() => toast.success("Copied"))}
              >
                <ClipboardCopy className="h-4 w-4" /> Copy all
              </button>
              <button className="btn-ghost !px-2" onClick={() => setPack(null)} aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="flex-1 overflow-auto whitespace-pre-wrap rounded-xl bg-white/80 p-4 text-[12.5px] leading-relaxed text-ink-800">{pack}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
