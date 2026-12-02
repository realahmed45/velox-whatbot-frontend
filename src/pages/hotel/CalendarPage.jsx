/**
 * Calendar — a 30-day availability grid across every room type, an inline
 * rate editor per room, and the housekeeping board underneath.
 *
 * Availability: GET /hotel/properties → GET /hotel/rooms/:id/availability
 * Rates:        PUT /hotel/rooms/:id { baseRate }
 * Housekeeping: GET /pms/units, PATCH /pms/units { roomTypeId, unitLabel, status }
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import api from "@/services/api";
import { useAuthStore } from "@/store/authStore";
import { usePropertyScope } from "@/store/propertyStore";
import toast from "react-hot-toast";
import {
  BedDouble,
  CalendarDays,
  Check,
  Hotel,
  Loader2,
  Sparkles,
  X,
} from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import Skeleton from "@/components/ui/Skeleton";
import { NumberTicker, Reveal } from "@/components/fx";

const DAYS = 30;

const errMsg = (e, fallback) => e?.response?.data?.message || fallback;

const isoDay = (d) => new Date(d).toISOString().slice(0, 10);

/* Green = free, amber = last unit, red = sold out. */
function cellStyle(available) {
  if (available <= 0)
    return "bg-rose-500/[0.12] text-rose-700 ring-rose-500/25";
  if (available === 1)
    return "bg-amber-400/[0.18] text-amber-800 ring-amber-500/25";
  return "bg-emerald-500/[0.10] text-emerald-700 ring-emerald-500/20";
}

/* ── Housekeeping ────────────────────────────────────────────────────────── */

// Order matters — clicking a chip advances to the next status.
const HK_STATUSES = ["clean", "dirty", "inspected", "out_of_service"];
const HK_META = {
  clean: {
    label: "Clean",
    cls: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20",
    dot: "bg-emerald-500",
  },
  dirty: {
    label: "Dirty",
    cls: "bg-amber-400/15 text-amber-800 ring-amber-500/25",
    dot: "bg-amber-500",
  },
  inspected: {
    label: "Inspected",
    cls: "bg-sky-500/10 text-sky-700 ring-sky-500/20",
    dot: "bg-sky-500",
  },
  out_of_service: {
    label: "Out of service",
    cls: "bg-rose-500/10 text-rose-700 ring-rose-500/20",
    dot: "bg-rose-500",
  },
};

function UnitChip({ roomTypeId, unit, onChanged }) {
  const [busy, setBusy] = useState(false);
  const meta = HK_META[unit.status] || HK_META.clean;

  const cycle = async () => {
    if (busy) return;
    const idx = HK_STATUSES.indexOf(unit.status);
    const next = HK_STATUSES[(idx + 1) % HK_STATUSES.length];
    setBusy(true);
    try {
      await api.patch("/pms/units", {
        roomTypeId,
        unitLabel: unit.label,
        status: next,
      });
      onChanged?.(roomTypeId, unit.label, next);
    } catch (e) {
      toast.error(errMsg(e, "Couldn't update that unit"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={cycle}
      disabled={busy}
      title={`${unit.label} — ${meta.label} (click to change)`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ring-1 ring-inset shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors duration-300 disabled:opacity-50 ${meta.cls}`}
    >
      {busy ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : (
        <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      )}
      <span>{unit.label}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={unit.status}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 0.75, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="font-medium"
        >
          {meta.label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

function Housekeeping({ propertyId }) {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState([]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/pms/units", {
        params: propertyId ? { propertyId } : undefined,
      });
      setRooms(data.rooms || []);
    } catch (e) {
      toast.error(errMsg(e, "Couldn't load housekeeping"));
    } finally {
      setLoading(false);
    }
  }, [propertyId]);

  useEffect(() => {
    load();
  }, [load]);

  // Patch just the one unit locally — no full refetch for a chip click.
  const onChanged = useCallback((roomTypeId, label, status) => {
    setRooms((rs) =>
      rs.map((r) =>
        String(r.roomTypeId) !== String(roomTypeId)
          ? r
          : {
              ...r,
              units: r.units.map((u) =>
                u.label === label ? { ...u, status } : u,
              ),
            },
      ),
    );
  }, []);

  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-20 w-full rounded-2xl" />
        <Skeleton className="h-20 w-full rounded-2xl" />
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <EmptyState
        icon={BedDouble}
        title="No units yet"
        description="Add room types with a unit count in Settings → Property & Rooms and they'll show up here."
      />
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {rooms.map((r, i) => (
        <Reveal key={r.roomTypeId} delay={i * 0.06} y={16} className="h-full">
        <div className="group h-full rounded-2xl bg-white p-4 ring-1 ring-ink-950 shadow-[0_1px_2px_rgb(var(--ink-950)/0.04)] transition-shadow duration-300 hover:shadow-[0_20px_40px_-28px_rgb(var(--ink-950)/0.35)] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="flex min-w-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-ink-950">
              <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:rotate-[-8deg]">
                <BedDouble className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <span className="truncate">{r.roomName}</span>
            </h3>
            <span className="flex-shrink-0 rounded-full bg-ink-950 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-white">
              {r.units.length} unit{r.units.length === 1 ? "" : "s"}
            </span>
          </div>
          {r.units.length === 0 ? (
            <p className="text-sm text-ink-500">No units in this room type.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {r.units.map((u) => (
                <UnitChip
                  key={u.label}
                  roomTypeId={r.roomTypeId}
                  unit={u}
                  onChanged={onChanged}
                />
              ))}
            </div>
          )}
        </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ── Rate editor ─────────────────────────────────────────────────────────── */

function RateEditor({ room, currency, onSaved, onClose }) {
  const [rate, setRate] = useState(String(room.baseRate ?? ""));
  const [saving, setSaving] = useState(false);

  const save = async () => {
    const baseRate = Number(rate);
    if (!Number.isFinite(baseRate) || baseRate < 0) {
      toast.error("Enter a valid rate");
      return;
    }
    setSaving(true);
    try {
      await api.put(`/hotel/rooms/${room._id}`, { baseRate });
      toast.success("Rate updated");
      onSaved?.(room._id, baseRate);
      onClose?.();
    } catch (e) {
      toast.error(errMsg(e, "Couldn't save that rate"));
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 ring-1 ring-brand-500/25 shadow-[0_12px_30px_-18px_rgb(var(--brand-500)/0.5)]">
      <div className="min-w-[160px]">
        <label className="label text-xs" htmlFor={`rate-${room._id}`}>
          Standard price the AI quotes ({currency || "USD"} per night)
        </label>
        <input
          id={`rate-${room._id}`}
          type="number"
          min="0"
          step="1"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          className="input py-2"
        />
      </div>
      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="btn bg-brand-500 text-onbrand hover:bg-brand-600 hover:-translate-y-0.5 active:scale-[0.97] px-3.5 py-2 text-xs"
      >
        {saving ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <Check className="w-3.5 h-3.5" />
        )}
        Save
      </button>
      <button
        type="button"
        onClick={onClose}
        className="btn-ghost px-3.5 py-2 text-xs"
      >
        <X className="w-3.5 h-3.5" /> Close
      </button>
      <DateRangeRates room={room} currency={currency} />
    </div>
  );
}

/**
 * What the booking sites sell for a date range: nightly price, minimum stay,
 * and closing / reopening dates. Saved straight to every connected site
 * (POST /hotel/rooms/:id/rates). Shown only once the room is connected.
 */
function DateRangeRates({ room, currency }) {
  const today = isoDay(new Date());
  const [f, setF] = useState({ from: today, to: today, price: "", minStay: "" });
  const [days, setDays] = useState(null); // null = loading, false = not connected
  const [busy, setBusy] = useState(null);

  const load = async (from = f.from, to = f.to) => {
    try {
      const { data } = await api.get(`/hotel/rooms/${room._id}/rates`, { params: { from, to } });
      setDays(data.connected ? data.days : false);
    } catch {
      setDays([]);
    }
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room._id]);

  const send = async (body, label) => {
    if (f.to < f.from) return toast.error("The end date is before the start date");
    setBusy(label);
    try {
      await api.post(`/hotel/rooms/${room._id}/rates`, { from: f.from, to: f.to, ...body });
      toast.success(`${label} on your booking sites`);
      await load();
    } catch (e) {
      toast.error(errMsg(e, "Couldn't save that"));
    } finally {
      setBusy(null);
    }
  };

  if (days === false) {
    return (
      <p className="basis-full text-xs text-ink-500">
        Once your booking sites are connected, you can set prices, minimum stay and closed dates for any date range here.
      </p>
    );
  }

  const price = Number(f.price);
  const minStay = Number(f.minStay);
  return (
    <div className="basis-full border-t border-ink-950/10 pt-3">
      <p className="text-xs font-semibold text-ink-900">Prices and rules on your booking sites, by date</p>
      <div className="mt-2 flex flex-wrap items-end gap-2">
        <label className="text-xs text-ink-600">
          From
          <input type="date" min={today} value={f.from} onChange={(e) => setF({ ...f, from: e.target.value, to: e.target.value > f.to ? e.target.value : f.to })} className="input mt-1 block py-2" />
        </label>
        <label className="text-xs text-ink-600">
          To (last night)
          <input type="date" min={f.from} value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })} className="input mt-1 block py-2" />
        </label>
        <label className="text-xs text-ink-600">
          Price per night ({currency || "USD"})
          <input type="number" min="1" step="1" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} className="input mt-1 block w-32 py-2" />
        </label>
        <label className="text-xs text-ink-600">
          Minimum nights
          <input type="number" min="1" step="1" value={f.minStay} onChange={(e) => setF({ ...f, minStay: e.target.value })} className="input mt-1 block w-24 py-2" />
        </label>
        <button
          type="button"
          disabled={!!busy || (!(price > 0) && !(minStay >= 1))}
          onClick={() => send({ ...(price > 0 ? { price } : {}), ...(minStay >= 1 ? { minStay } : {}) }, "Saved")}
          className="btn bg-brand-500 px-3.5 py-2 text-xs text-onbrand hover:bg-brand-600 disabled:opacity-50"
        >
          {busy === "Saved" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />} Save for these dates
        </button>
        <button type="button" disabled={!!busy} onClick={() => send({ closed: true }, "Dates closed")} className="btn-secondary px-3.5 py-2 text-xs disabled:opacity-50">
          Close these dates
        </button>
        <button type="button" disabled={!!busy} onClick={() => send({ closed: false }, "Dates reopened")} className="btn-ghost px-3.5 py-2 text-xs disabled:opacity-50">
          Reopen
        </button>
        <button type="button" onClick={() => load()} className="btn-ghost px-3 py-2 text-xs">
          Show current
        </button>
      </div>
      {Array.isArray(days) && days.length > 0 && (
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {days.slice(0, 31).map((d) => (
            <div key={d.date} className={`min-w-[76px] rounded-lg border px-2 py-1.5 text-center text-[11px] ${d.closed ? "border-rose-300 bg-rose-50 text-rose-700" : "border-ink-950/20 bg-white text-ink-700"}`}>
              <p className="font-semibold">{d.date.slice(5)}</p>
              <p>{d.closed ? "Closed" : d.price != null ? `${d.price}` : "no price"}</p>
              <p className="text-ink-500">
                {d.available != null ? `${d.available} left` : ""}
                {d.minStay > 1 ? ` · min ${d.minStay}` : ""}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function CalendarPage() {
  // Which hotel's calendar this is (multi-property accounts only).
  const { activeWorkspace } = useAuthStore();
  const { propertyId } = usePropertyScope(activeWorkspace);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [property, setProperty] = useState(null);
  const [rooms, setRooms] = useState([]);
  // roomId → [{ date, available }]
  const [availability, setAvailability] = useState({});
  const [openRoom, setOpenRoom] = useState(null);

  const from = useMemo(() => isoDay(new Date()), []);

  const dates = useMemo(() => {
    const start = new Date(from);
    return Array.from({ length: DAYS }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [from]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/hotel/properties");
      const props = (data.properties || []).filter((p) => p.active !== false);
      // Honour the sidebar's property choice; fall back to the first so a
      // single-property account (and a stale id) behaves exactly as before.
      const prop =
        props.find((p) => String(p._id) === String(propertyId)) ||
        props[0] ||
        null;
      setProperty(prop);

      if (!prop) {
        setRooms([]);
        setAvailability({});
        setFailed(false);
        return;
      }

      const { data: roomData } = await api.get(
        `/hotel/properties/${prop._id}/rooms`,
      );
      const list = roomData.roomTypes || roomData.rooms || [];
      setRooms(list);

      // One availability call per room — tolerate individual failures.
      const results = await Promise.all(
        list.map((r) =>
          api
            .get(`/hotel/rooms/${r._id}/availability`, {
              params: { from, days: DAYS },
            })
            .then((res) => [r._id, res.data.nights || []])
            .catch(() => [r._id, []]),
        ),
      );
      setAvailability(Object.fromEntries(results));
      setFailed(false);
    } catch (e) {
      setFailed(true);
      toast.error(errMsg(e, "Couldn't load your calendar"));
    } finally {
      setLoading(false);
    }
  }, [from, propertyId]);

  useEffect(() => {
    load();
  }, [load]);

  const onRateSaved = useCallback((roomId, baseRate) => {
    setRooms((rs) =>
      rs.map((r) => (String(r._id) === String(roomId) ? { ...r, baseRate } : r)),
    );
  }, []);

  const currency = property?.currency || "USD";

  // Read-only summary of the grid for the KPI strip.
  const summary = useMemo(() => {
    let freeTonight = 0;
    let soldOut = 0;
    let lastUnit = 0;
    for (const r of rooms) {
      const nights = availability[r._id] || [];
      if (nights[0]) freeTonight += Math.max(0, Number(nights[0].available) || 0);
      for (const n of nights) {
        if (n.available <= 0) soldOut += 1;
        else if (n.available === 1) lastUnit += 1;
      }
    }
    return { freeTonight, soldOut, lastUnit };
  }, [rooms, availability]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-12 pt-6 sm:px-6 sm:pt-8 lg:px-8">
      <Reveal className="mb-6 sm:mb-8">
        <div className="flex items-center gap-3.5">
          <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-brand-500 text-onbrand border border-ink-950">
            <CalendarDays className="h-5 w-5" strokeWidth={1.8} />
          </div>
          <div className="min-w-0">
            <h1 className="font-display font-extrabold tracking-[-0.045em] text-[30px] leading-[1.02] text-ink-950 sm:text-[42px]">
              Calendar
            </h1>
            <p className="mt-0.5 text-sm text-ink-500">
              The next{" "}
              <span className="font-semibold text-brand-600">30 days</span>, and
              who's cleaning what.
            </p>
          </div>
        </div>
      </Reveal>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-56 w-full rounded-2xl" />
          <Skeleton className="h-32 w-full rounded-2xl" />
        </div>
      ) : failed ? (
        <EmptyState
          icon={CalendarDays}
          title="Couldn't load the calendar"
          description="We couldn't reach your rooms. Check your connection and try again."
          action={
            <button type="button" onClick={load} className="btn bg-brand-500 text-onbrand hover:bg-brand-600 hover:-translate-y-0.5 active:scale-[0.97]">
              Try again
            </button>
          }
        />
      ) : !property ? (
        <EmptyState
          icon={Hotel}
          title="No property yet"
          description="Add your hotel in Settings → Property & Rooms and your availability will appear here."
        />
      ) : rooms.length === 0 ? (
        <EmptyState
          icon={BedDouble}
          title="No rooms yet"
          description="Add your first room type in Settings → Property & Rooms to see the 30-day grid."
        />
      ) : (
        <>
          {/* ── KPI strip ──────────────────────────────────────────── */}
          <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { label: "Room types", value: rooms.length, icon: BedDouble },
              { label: "Free tonight", value: summary.freeTonight, icon: Check, hero: true },
              { label: "Last-unit nights", value: summary.lastUnit, icon: Sparkles },
              { label: "Sold-out nights", value: summary.soldOut, icon: X },
            ].map((k, i) => (
              <Reveal key={k.label} delay={i * 0.05} className="h-full">
                <div
                  className={`group relative h-full overflow-hidden rounded-2xl p-4 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 sm:p-5 ${
                    k.hero
                      ? "bg-brand-500 text-onbrand border border-ink-950"
                      : "bg-white ring-1 ring-ink-950 hover:shadow-[6px_6px_0_0_rgb(var(--brand-500))] hover:ring-brand-500/25"
                  }`}
                >
                  {k.hero && (
                    <div aria-hidden className="hidden" />
                  )}
                  <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand-500 transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="relative flex items-start justify-between gap-2">
                    <p className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${k.hero ? "text-onbrand/70" : "text-ink-400"}`}>
                      {k.label}
                    </p>
                    <span
                      className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-xl transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:rotate-[-8deg] ${
                        k.hero ? "bg-white/30 text-onbrand" : "bg-brand-50 text-brand-600"
                      }`}
                    >
                      <k.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    </span>
                  </div>
                  <p className={`relative mt-3 text-3xl font-semibold tracking-[-0.04em] tabular-nums sm:text-[34px] ${k.hero ? "text-onbrand" : "text-ink-950"}`}>
                    <NumberTicker value={k.value} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* ── Availability grid ──────────────────────────────────── */}
          <section className="mb-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-geist text-lg font-semibold tracking-[-0.03em] text-ink-950">
                Availability
              </h2>
              <div className="flex items-center gap-1 rounded-full bg-white p-1 text-xs font-medium text-ink-500 ring-1 ring-ink-950">
                <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5">
                  <span className="h-2.5 w-2.5 rounded-[4px] bg-emerald-500/20 ring-1 ring-inset ring-emerald-500/30" />
                  Free
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5">
                  <span className="h-2.5 w-2.5 rounded-[4px] bg-amber-400/30 ring-1 ring-inset ring-amber-500/30" />
                  1 left
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5">
                  <span className="h-2.5 w-2.5 rounded-[4px] bg-rose-500/20 ring-1 ring-inset ring-rose-500/30" />
                  Full
                </span>
              </div>
            </div>

            <Reveal delay={0.05} y={16} className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink-950 shadow-[0_24px_48px_-36px_rgb(var(--ink-950)/0.35)]">
              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-0">
                  <thead>
                    <tr>
                      <th className="sticky left-0 top-0 z-20 min-w-[132px] border-b border-r border-ink-200 bg-offwhite px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-400 sm:min-w-[180px]">
                        Room
                      </th>
                      {dates.map((d, i) => {
                        const today = i === 0;
                        const weekend = d.getDay() === 0 || d.getDay() === 6;
                        return (
                          <th
                            key={d.toISOString()}
                            className={`min-w-[36px] border-b border-ink-950/20 px-1 py-2 text-center text-[10px] font-semibold ${
                              today
                                ? "bg-brand-50 text-brand-600"
                                : weekend
                                  ? "bg-ink-100 text-ink-400"
                                  : "bg-offwhite text-ink-400"
                            }`}
                          >
                            <span className="block uppercase leading-tight">
                              {d.toLocaleDateString(undefined, { weekday: "narrow" })}
                            </span>
                            <span
                              className={`mx-auto mt-0.5 grid h-5 w-5 place-items-center rounded-full text-[11px] font-semibold leading-none tabular-nums ${
                                today
                                  ? "bg-brand-500 text-onbrand shadow-[0_4px_10px_-4px_rgb(var(--brand-500)/0.7)]"
                                  : "text-ink-800"
                              }`}
                            >
                              {d.getDate()}
                            </span>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {rooms.map((room) => {
                      const nights = availability[room._id] || [];
                      const open = String(openRoom) === String(room._id);
                      return (
                        <tr
                          key={room._id}
                          className={`group/row transition-colors duration-300 ${
                            open ? "bg-brand-50" : "hover:bg-brand-50/40"
                          }`}
                        >
                          <td
                            className={`sticky left-0 z-10 border-b border-r border-ink-950/20 px-2 py-1.5 transition-colors duration-300 ${
                              open ? "bg-brand-50" : "bg-white group-hover/row:bg-offwhite"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setOpenRoom(open ? null : room._id)
                              }
                              aria-expanded={open}
                              className={`group block w-full max-w-[150px] rounded-lg px-1.5 py-1 text-left transition-all duration-300 ease-spring active:scale-[0.97] sm:max-w-none ${
                                open ? "" : "hover:translate-x-0.5"
                              }`}
                            >
                              <span
                                className={`block truncate text-sm font-semibold transition-colors ${
                                  open ? "text-brand-600" : "text-ink-950 group-hover:text-brand-600"
                                }`}
                              >
                                {room.name}
                              </span>
                              <span className="mt-0.5 block text-[11px] tabular-nums text-ink-500">
                                {currency} {Number(room.baseRate || 0)} · tap to edit
                              </span>
                            </button>
                          </td>
                          {dates.map((d, i) => {
                            const night = nights[i];
                            const available = night ? night.available : null;
                            return (
                              <td
                                key={d.toISOString()}
                                className={`border-b border-ink-950/20 px-0.5 py-1 text-center ${
                                  i === 0 ? "bg-brand-500/[0.06]" : ""
                                }`}
                              >
                                {available == null ? (
                                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink-900/[0.04] text-[11px] font-semibold text-ink-400">
                                    –
                                  </span>
                                ) : (
                                  <span
                                    title={`${d.toLocaleDateString()} — ${available} free`}
                                    className={`relative inline-flex h-7 w-7 cursor-default items-center justify-center rounded-lg text-[11px] font-semibold tabular-nums ring-1 ring-inset transition-transform duration-300 ease-spring hover:z-[5] hover:scale-[1.18] hover:shadow-[0_6px_14px_-6px_rgb(var(--ink-950)/0.35)] ${cellStyle(available)}`}
                                  >
                                    {available}
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <AnimatePresence initial={false}>
                {openRoom && (
                  <motion.div
                    key={String(openRoom)}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-ink-200 bg-offwhite p-3 sm:p-4">
                      <RateEditor
                        room={rooms.find((r) => String(r._id) === String(openRoom))}
                        currency={currency}
                        onSaved={onRateSaved}
                        onClose={() => setOpenRoom(null)}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          </section>

          {/* ── Housekeeping ───────────────────────────────────────── */}
          <section>
            <div className="mb-1.5 flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-onbrand">
                <Sparkles className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <h2 className="font-geist text-lg font-semibold tracking-[-0.03em] text-ink-950">
                Housekeeping
              </h2>
            </div>
            <p className="mb-4 text-xs text-ink-500">
              Tap a unit to move it through clean → dirty → inspected → out of
              service.
            </p>
            <Housekeeping propertyId={propertyId} />
          </section>
        </>
      )}
    </div>
  );
}
