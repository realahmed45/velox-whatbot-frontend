/**
 * ExtraSitesPanel — "Add another booking site": search any booking site in the
 * world beyond Booking.com, Airbnb, Expedia and Trip.com, and add it for
 * $10/month (any plan). Not listed? Request it by name.
 *
 *   GET  /hotel/channels/catalog → { other: [{ key, name }], usage, extraPrice }
 *   POST /hotel/wubook/sites { ota, otaName, otaHotelId }
 *        → { site }  (a paid extra channel was free)  |  402 extra_channel_required
 *   402 → buyExtraChannel() → Creem checkout → webhook connects the site.
 *
 * The Botlify team connects these sites by hand, so they show "Our team is
 * connecting it" until an admin marks them live.
 */
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Loader2, Plus, Search, X } from "lucide-react";
import api from "@/services/api";

/** Open the $10/month checkout for one extra channel (optionally for a given site). */
export async function buyExtraChannel(site = {}) {
  const { data } = await api.post("/billing/creem/addon", {
    addon: "extra_channel",
    ota: site.ota,
    otaName: site.otaName,
    otaHotelId: site.otaHotelId,
  });
  if (!data?.url) throw new Error("No checkout link");
  window.location.href = data.url;
}

/** Same rule as the backend's otaCatalog.customKey. */
const customKey = (name) =>
  "custom-" +
  String(name || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

export default function ExtraSitesPanel({ catalog, sites, onAdded }) {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState(null); // { key, name }
  const [hotelId, setHotelId] = useState("");
  const [busy, setBusy] = useState(false);

  const usage = catalog?.usage || {};
  const price = catalog?.extraPrice || 10;
  const free = usage.unlimited || (usage.extraFree || 0) > 0;

  const results = useMemo(() => {
    const list = (catalog?.other || []).filter((c) => !sites[c.key]);
    const term = q.trim().toLowerCase();
    if (!term) return list.slice(0, 12);
    return list.filter((c) => c.name.toLowerCase().includes(term) || c.key.includes(term.replace(/\s+/g, "_"))).slice(0, 20);
  }, [catalog, sites, q]);

  const term = q.trim();
  const core = (catalog?.core || []).find((c) => c.name.toLowerCase() === term.toLowerCase());
  const exact = (catalog?.other || []).some((c) => c.name.toLowerCase() === term.toLowerCase());
  const canRequest = term.length >= 2 && !exact && !core;

  const add = async () => {
    if (!picked || busy) return;
    setBusy(true);
    const body = { ota: picked.key, otaName: picked.name, otaHotelId: hotelId.trim() };
    try {
      const { data } = await api.post("/hotel/wubook/sites", body);
      toast.success(`${picked.name} added. Our team is connecting it, usually within 1–2 working days.`);
      onAdded?.(data?.site);
      setPicked(null);
      setHotelId("");
      setQ("");
    } catch (err) {
      const d = err?.response?.data || {};
      if (err?.response?.status === 402 && d.code === "extra_channel_required") {
        try {
          toast(`Taking you to checkout: ${picked.name} for $${price}/month.`, { icon: "💳" });
          await buyExtraChannel(body);
          return; // leaving the page
        } catch (e) {
          toast.error(e?.response?.data?.message || "Couldn't open checkout. Please try again.");
        }
      } else {
        toast.error(d.message || `Couldn't add ${picked.name}. Please try again.`);
      }
    }
    setBusy(false);
  };

  return (
    <div className="relative mt-6 rounded-[18px] border border-dashed border-ink-950 bg-cream/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h4 className="font-display text-[18px] font-extrabold tracking-[-0.03em] text-ink-950">Add another booking site</h4>
          <p className="mt-0.5 text-[13px] text-ink-600">
            Sell on Agoda, Vrbo, Hostelworld or any other site, anywhere in the world. ${price}/month per extra site, on any plan.
          </p>
        </div>
        {!usage.unlimited && (usage.extraPaid || 0) > 0 && (
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-ink-700 ring-1 ring-ink-950/80">
            Extra channels: {usage.extraNeeded || 0} of {usage.extraPaid} used
          </span>
        )}
      </div>

      {!picked ? (
        <>
          <label htmlFor="extra-site-search" className="sr-only">
            Search booking sites
          </label>
          <div className="relative mt-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <input
              id="extra-site-search"
              className="input pl-10"
              placeholder="Search booking sites, e.g. Agoda"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              autoComplete="off"
            />
          </div>
          {core && (
            <p className="mt-2 text-[12.5px] text-ink-600">{core.name} is one of the main sites. Connect it in the list above.</p>
          )}
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Booking sites">
            {results.map((c) => (
              <li key={c.key}>
                <button
                  type="button"
                  onClick={() => setPicked(c)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink-950 bg-white px-3.5 text-[13.5px] font-semibold text-ink-950 transition-colors hover:bg-peach"
                >
                  <Plus className="h-3.5 w-3.5" /> {c.name}
                </button>
              </li>
            ))}
            {canRequest && (
              <li>
                <button
                  type="button"
                  onClick={() => setPicked({ key: customKey(term), name: term.slice(0, 60), custom: true })}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-dashed border-ink-950 bg-white px-3.5 text-[13.5px] font-semibold text-brand-700 hover:bg-peach"
                >
                  <Plus className="h-3.5 w-3.5" /> Request “{term.slice(0, 40)}”
                </button>
              </li>
            )}
          </ul>
          {!results.length && !canRequest && !core && (
            <p className="mt-2 text-[12.5px] text-ink-500">Type the name of the booking site you use.</p>
          )}
        </>
      ) : (
        <form
          className="mt-4 rounded-2xl border border-ink-950 bg-white p-4"
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-ink-950">{picked.name}</p>
            <button type="button" onClick={() => setPicked(null)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-peach" aria-label="Choose another site">
              <X className="h-4 w-4" />
            </button>
          </div>
          <label htmlFor="extra-site-id" className="label mt-3">
            Your property ID on {picked.name} <span className="font-normal text-ink-400">(optional)</span>
          </label>
          <input
            id="extra-site-id"
            className="input font-mono"
            value={hotelId}
            onChange={(e) => setHotelId(e.target.value.slice(0, 60))}
            placeholder="Helps our team connect it faster"
            autoComplete="off"
          />
          <p className="mt-2 text-[12.5px] text-ink-600">
            {free
              ? "This uses an extra channel you already pay for. "
              : `$${price}/month, billed with your plan by card. Cancel it any time from Billing. `}
            Our team connects it, usually within 1–2 working days, and we email you when it's live.
          </p>
          <button type="submit" disabled={busy} className="btn-primary mt-3 min-h-[44px] w-full justify-center sm:w-auto">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            {free ? `Add ${picked.name}` : `Add ${picked.name} · $${price}/month`}
          </button>
        </form>
      )}
    </div>
  );
}
