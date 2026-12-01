/**
 * Get listed — brand-new hotels go live on Booking.com, Airbnb, Expedia and
 * Agoda through Botlify, without ever having used a booking site before.
 *
 * Botlify is the master copy: the wizard fills Property + RoomTypes (shared
 * with the website and the AI) and a ListingProfile (business identity,
 * listing policies, AI listing text, per-site progress). Readiness per site
 * is computed server-side and every missing item jumps to the step that
 * fixes it. The last step is a per-site go-live guide with copy buttons; once
 * a site approves the listing the hotel pastes its new ID and the existing
 * WuBook auto-connect takes over. Hotels that want it done for them request
 * our team (assisted mode) — the admin panel sees the full listing pack.
 *
 * API: GET/PUT /listing, POST /listing/generate, GET /listing/pack,
 *      PATCH /listing/sites/:ota, POST /listing/assist,
 *      PUT /hotel/properties/:id, POST /hotel/properties/:id/rooms,
 *      PUT /hotel/rooms/:id, POST /hotel/wubook/sites
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { clsx } from "clsx";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Briefcase,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Download,
  ExternalLink,
  Globe2,
  Handshake,
  Loader2,
  MapPin,
  Plus,
  Rocket,
  ScrollText,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import api from "@/services/api";
import PhotoUploader from "@/components/PhotoUploader";
import { Reveal, Spotlight, PulseDot } from "@/components/fx";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import {
  BED_OPTIONS,
  CANCELLATION_OPTIONS,
  GO_LIVE_STEPS,
  VISIBLE_LISTING_SITES,
  PROPERTY_AMENITIES,
  PROPERTY_TYPES,
  ROOM_AMENITIES,
  SITE_STATES,
  siteByOta,
} from "@/data/listingSpec";

const spring = { type: "spring", stiffness: 420, damping: 30 };

const STEPS = [
  { id: "sites", label: "Booking sites", Icon: Globe2 },
  { id: "business", label: "Business", Icon: Briefcase },
  { id: "property", label: "Property", Icon: Building2 },
  { id: "rooms", label: "Rooms", Icon: BedDouble },
  { id: "amenities", label: "Facilities", Icon: Sparkles },
  { id: "policies", label: "Policies", Icon: ScrollText },
  { id: "photos", label: "Photos", Icon: Camera },
  { id: "content", label: "Listing text", Icon: Wand2 },
  { id: "golive", label: "Go live", Icon: Rocket },
];

const errMsg = (e, fallback) => e?.response?.data?.message || fallback;

const blankRoom = () => ({
  _id: null,
  name: "",
  unitsCount: 1,
  maxOccupancy: 2,
  maxAdults: 2,
  maxChildren: 0,
  bedConfig: "",
  sizeSqm: "",
  bathroom: "private",
  baseRate: "",
  breakfast: { included: false, price: 0 },
  amenities: [],
  photos: [],
});

const roomDraft = (r) => ({
  ...blankRoom(),
  ...r,
  sizeSqm: r.sizeSqm ?? "",
  baseRate: r.baseRate ? String(r.baseRate) : "",
  breakfast: { included: !!r.breakfast?.included, price: r.breakfast?.price || 0 },
  amenities: r.amenities || [],
  photos: r.photos || [],
});

/** Pull "lat,lng" out of a Google Maps link or a typed pair. */
function parseLatLng(text) {
  const s = String(text || "");
  const m =
    s.match(/@(-?\d+\.\d+),\s*(-?\d+\.\d+)/) ||
    s.match(/[?&](?:q|query|ll)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/) ||
    s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) ||
    s.match(/^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/);
  if (!m) return null;
  const lat = Number(m[1]);
  const lng = Number(m[2]);
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat, lng };
}

async function copy(text, what = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(what);
  } catch {
    toast.error("Couldn't copy. Select the text and copy it by hand.");
  }
}

export default function GetListedPage() {
  useDocumentTitle("Get listed");
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState(null); // { profile, property, rooms, readiness }
  const [prop, setProp] = useState(null); // property draft
  const [rooms, setRooms] = useState([]); // room drafts
  const [profile, setProfile] = useState(null); // profile draft
  const [mapInput, setMapInput] = useState("");

  const step = STEPS.some((s) => s.id === params.get("step")) ? params.get("step") : "sites";
  const stepIdx = STEPS.findIndex((s) => s.id === step);
  const goTo = useCallback(
    (id) => {
      setParams((p) => {
        const n = new URLSearchParams(p);
        n.set("step", id);
        return n;
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [setParams],
  );

  const apply = useCallback((d) => {
    setData(d);
    setProp(d.property);
    setRooms((d.rooms || []).map(roomDraft));
    setProfile(d.profile);
  }, []);

  const load = useCallback(async () => {
    try {
      const { data: d } = await api.get("/listing");
      apply(d);
    } catch (e) {
      toast.error(errMsg(e, "Couldn't load your listing."));
    } finally {
      setLoading(false);
    }
  }, [apply]);

  useEffect(() => {
    load();
  }, [load]);

  const setP = (fields) => setProp((cur) => ({ ...cur, ...fields }));
  const setProf = (section, fields) =>
    setProfile((cur) => ({ ...cur, [section]: { ...(cur?.[section] || {}), ...fields } }));

  // ── Saving ──────────────────────────────────────────────────────────────
  const saveProfile = async (patch) => {
    const { data: d } = await api.put("/listing", patch);
    return d;
  };
  const saveProperty = async (fields) => {
    await api.put(`/hotel/properties/${prop._id}`, fields);
  };
  const saveRooms = async () => {
    for (const r of rooms) {
      const body = {
        name: r.name.trim() || "Room",
        unitsCount: Math.max(1, Number(r.unitsCount) || 1),
        maxOccupancy: Math.max(1, Number(r.maxOccupancy) || 2),
        maxAdults: Math.max(1, Number(r.maxAdults) || 2),
        maxChildren: Math.max(0, Number(r.maxChildren) || 0),
        bedConfig: r.bedConfig,
        sizeSqm: r.sizeSqm === "" ? undefined : Number(r.sizeSqm) || undefined,
        bathroom: r.bathroom,
        baseRate: Number(r.baseRate) || 0,
        currency: prop.currency,
        breakfast: r.breakfast,
        amenities: r.amenities,
        photos: (r.photos || []).filter((p) => p.url).map((p, j) => ({ url: p.url, caption: p.caption || "", position: j })),
      };
      if (r._id) await api.put(`/hotel/rooms/${r._id}`, body);
      else await api.post(`/hotel/properties/${prop._id}/rooms`, body);
    }
  };

  /** Save whatever the current step owns, refresh readiness, then move on. */
  const saveStep = async (advance = true) => {
    setSaving(true);
    try {
      let d = null;
      switch (step) {
        case "sites":
          if (!profile.targets?.length) {
            toast.error("Pick at least one booking site.");
            return;
          }
          d = await saveProfile({ targets: profile.targets, mode: profile.mode });
          break;
        case "business":
          d = await saveProfile({ business: profile.business });
          break;
        case "property":
          await saveProperty({
            name: prop.name,
            propertyType: prop.propertyType,
            starRating: Number(prop.starRating) || 0,
            address: prop.address,
            city: prop.city,
            state: prop.state,
            zipCode: prop.zipCode,
            country: prop.country,
            currency: prop.currency,
            phone: prop.phone,
            email: prop.email,
            ...(Number.isFinite(prop.latitude) ? { latitude: prop.latitude, longitude: prop.longitude } : {}),
          });
          break;
        case "rooms":
          if (rooms.some((r) => !r.name.trim())) {
            toast.error("Give every room type a name.");
            return;
          }
          await saveRooms();
          break;
        case "amenities":
          await saveProperty({ amenities: prop.amenities || [] });
          break;
        case "policies":
          await saveProperty({ checkInTime: prop.checkInTime, checkOutTime: prop.checkOutTime, rules: prop.rules });
          d = await saveProfile({ policies: profile.policies });
          break;
        case "photos":
          await saveProperty({
            photos: (prop.photos || []).filter((p) => p.url).map((p, j) => ({ url: p.url, caption: p.caption || "", position: j })),
          });
          await saveRooms();
          break;
        case "content":
          d = await saveProfile({ content: profile.content });
          break;
        default:
          break;
      }
      if (d) apply(d);
      else await load();
      toast.success("Saved");
      if (advance && stepIdx < STEPS.length - 1) goTo(STEPS[stepIdx + 1].id);
    } catch (e) {
      toast.error(errMsg(e, "Couldn't save. Try again."));
    } finally {
      setSaving(false);
    }
  };

  if (loading || !profile || !prop) return <LoadingState />;

  const readiness = data?.readiness || { sites: [], overall: 0 };
  const missingSteps = new Set(readiness.sites.flatMap((s) => s.missing.map((m) => m.step)));

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-8">
      <Header readiness={readiness} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[230px_1fr]">
        {/* Stepper */}
        <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0">
          {STEPS.map((s, i) => {
            const active = s.id === step;
            const todo = missingSteps.has(s.id);
            return (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className={clsx(
                  "group flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-all duration-300 lg:w-full",
                  active ? "bg-white text-ink-950 shadow-[0_0_0_1px_rgb(var(--brand-500)/0.35),0_10px_24px_-14px_rgb(var(--brand-500)/0.5)]" : "text-ink-600 hover:bg-white/70",
                )}
              >
                <span
                  className={clsx(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-lg text-[11px] font-semibold transition-transform duration-500 ease-spring group-hover:-translate-y-0.5",
                    active ? "bg-sunset text-white" : todo ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700",
                  )}
                >
                  {todo || active ? i + 1 : <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="whitespace-nowrap">{s.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Step body */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}>
              {step === "sites" && <SitesStep profile={profile} setProfile={setProfile} onAssisted={(d) => apply(d)} />}
              {step === "business" && <BusinessStep b={profile.business || {}} set={(f) => setProf("business", f)} />}
              {step === "property" && <PropertyStep p={prop} set={setP} mapInput={mapInput} setMapInput={setMapInput} />}
              {step === "rooms" && <RoomsStep rooms={rooms} setRooms={setRooms} currency={prop.currency} />}
              {step === "amenities" && <AmenitiesStep p={prop} set={setP} />}
              {step === "policies" && (
                <PoliciesStep p={prop} set={setP} pol={profile.policies || {}} setPol={(f) => setProf("policies", f)} />
              )}
              {step === "photos" && <PhotosStep p={prop} set={setP} rooms={rooms} setRooms={setRooms} />}
              {step === "content" && (
                <ContentStep c={profile.content || {}} set={(f) => setProf("content", f)} onGenerated={(d) => apply(d)} />
              )}
              {step === "golive" && <GoLiveStep data={data} profile={profile} onChange={apply} goTo={goTo} />}
            </motion.div>
          </AnimatePresence>

          {step !== "golive" && (
            <div className="mt-5 flex items-center justify-between gap-3">
              <button className="btn-ghost" disabled={stepIdx === 0 || saving} onClick={() => goTo(STEPS[Math.max(0, stepIdx - 1)].id)}>
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button className="btn-primary" disabled={saving} onClick={() => saveStep(true)}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Save and continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Pieces ──────────────────────────────────────────────────────────────────

function LoadingState() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
      <div className="h-24 animate-pulse rounded-3xl bg-ink-900/[0.06]" />
      <div className="mt-6 grid gap-6 lg:grid-cols-[230px_1fr]">
        <div className="h-72 animate-pulse rounded-2xl bg-ink-900/[0.06]" />
        <div className="h-96 animate-pulse rounded-2xl bg-ink-900/[0.06]" />
      </div>
    </div>
  );
}

function Header({ readiness }) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="group flex min-w-0 items-center gap-3.5">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sunset text-white shadow-[0_14px_28px_-14px_rgb(var(--brand-600)/0.7)] transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:rotate-[-8deg]">
            <Rocket className="h-5 w-5" strokeWidth={1.8} />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink-950 sm:text-3xl">
              Get listed on <span className="font-serif font-normal italic">booking sites</span>
            </h1>
            <p className="text-sm text-ink-500">
              New to Booking.com and Airbnb? Fill this in once and Botlify prepares everything they ask for.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {readiness.sites.map((s) => (
            <div key={s.ota} className="card flex items-center gap-2.5 px-3 py-2">
              <ScoreRing value={s.score} />
              <div className="text-[12px] leading-tight">
                <div className="font-semibold text-ink-900">{s.label}</div>
                <div className={s.ready ? "text-emerald-700" : "text-ink-500"}>{s.ready ? "Ready to list" : `${s.missing.length} to do`}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function ScoreRing({ value, size = 34 }) {
  const r = (size - 5) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="shrink-0 -rotate-90" aria-label={`${value}% ready`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" style={{ stroke: "rgb(var(--ink-950) / 0.08)" }} strokeWidth="4" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        style={{ stroke: value >= 100 ? "#10B981" : "rgb(var(--brand-500))", transition: "stroke-dashoffset .6s cubic-bezier(.16,1,.3,1)" }}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (c * Math.min(100, value)) / 100}
      />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" className="rotate-90 fill-ink-900 text-[9px] font-semibold" style={{ transformOrigin: "center" }}>
        {value}
      </text>
    </svg>
  );
}

function Card({ title, sub, children, className }) {
  return (
    <div className={clsx("card p-5 sm:p-6", className)}>
      {title && <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink-950">{title}</h2>}
      {sub && <p className="mt-0.5 text-[13px] text-ink-500">{sub}</p>}
      <div className={title || sub ? "mt-5" : ""}>{children}</div>
    </div>
  );
}

function Field({ label, hint, children, className }) {
  return (
    <label className={clsx("block", className)}>
      <span className="label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[12px] text-ink-500">{hint}</span>}
    </label>
  );
}

function Chips({ options, value = [], onChange }) {
  const set = new Set(value);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = set.has(o);
        return (
          <button
            type="button"
            key={o}
            onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
            className={clsx(
              "rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-300 ease-spring active:scale-95",
              on ? "bg-ink-950 text-white" : "bg-white text-ink-700 ring-1 ring-ink-900/10 hover:-translate-y-0.5 hover:ring-ink-900/20",
            )}
          >
            {on && <Check className="-ml-0.5 mr-1 inline h-3.5 w-3.5" />}
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-xl bg-white/70 px-3.5 py-2.5 ring-1 ring-ink-900/[0.06]">
      <span className="text-[13px] font-medium text-ink-800">{label}</span>
      <span className="toggle">
        <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="slider" />
      </span>
    </label>
  );
}

// ── Step 1: sites + who does it ─────────────────────────────────────────────

function SitesStep({ profile, setProfile, onAssisted }) {
  const targets = profile.targets || [];
  const [when, setWhen] = useState(profile.assisted?.preferredTime || "");
  const [asking, setAsking] = useState(false);
  const toggle = (ota) =>
    setProfile((p) => ({ ...p, targets: targets.includes(ota) ? targets.filter((t) => t !== ota) : [...targets, ota] }));

  const askTeam = async () => {
    setAsking(true);
    try {
      await api.put("/listing", { targets, mode: "assisted" });
      const { data } = await api.post("/listing/assist", { preferredTime: when });
      onAssisted(data);
      toast.success("Request sent. Our team will contact you within one working day.");
    } catch (e) {
      toast.error(errMsg(e, "Couldn't send the request."));
    } finally {
      setAsking(false);
    }
  };

  const assisted = profile.assisted?.status && profile.assisted.status !== "none";

  return (
    <div className="space-y-5">
      <Card title="Where do you want to be listed?" sub="Pick the sites. Booking.com and Airbnb bring most bookings in Bali. You can add more later.">
        <div className="grid gap-3 sm:grid-cols-2">
          {VISIBLE_LISTING_SITES.map((s) => {
            const on = targets.includes(s.ota);
            return (
              <Spotlight
                as="button"
                key={s.ota}
                onClick={() => toggle(s.ota)}
                className={clsx(
                  "card relative p-4 text-left transition-all duration-300 hover:-translate-y-0.5",
                  on && "shadow-[0_0_0_2px_rgb(var(--brand-500)/0.65)]",
                )}
              >
                <div className="flex items-center gap-3">
                  <span className={clsx("grid h-9 w-9 place-items-center rounded-xl text-[13px] font-bold", s.tint)}>{s.name[0]}</span>
                  <span className="font-semibold text-ink-900">{s.name}</span>
                  <span
                    className={clsx(
                      "ml-auto grid h-5 w-5 place-items-center rounded-full transition-all",
                      on ? "bg-sunset text-white" : "ring-1 ring-ink-900/15",
                    )}
                  >
                    {on && <Check className="h-3 w-3" />}
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-ink-500">{s.blurb}</p>
              </Spotlight>
            );
          })}
        </div>
      </Card>

      <Card title="Who does the setup?" sub="The account is always in your hotel's name. You own it, we help.">
        <div className="grid gap-3 sm:grid-cols-2">
          <ModeCard
            active={profile.mode !== "assisted"}
            onClick={() => setProfile((p) => ({ ...p, mode: "self" }))}
            Icon={ClipboardCopy}
            title="I'll do it with Botlify's guide"
            body="Fill in this wizard, then follow the step-by-step guide with copy buttons. About 1 hour per site."
          />
          <ModeCard
            active={profile.mode === "assisted"}
            onClick={() => setProfile((p) => ({ ...p, mode: "assisted" }))}
            Icon={Handshake}
            title="Do it for me"
            body="Our team or your Botlify consultant sets up the listings with you, on a call or in person. You'll only need to verify your ID and bank details on each site."
          />
        </div>

        {profile.mode === "assisted" && (
          <div className="mt-4 rounded-2xl bg-sunset-soft p-4">
            {assisted ? (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div className="text-[13px] text-ink-800">
                  <div className="font-semibold">
                    {profile.assisted.status === "done" ? "Setup completed by our team" : profile.assisted.status === "in_progress" ? "Our team is working on your listings" : "Request received"}
                  </div>
                  <p className="mt-0.5 text-ink-600">
                    Keep filling in the steps. The more you complete, the faster we can go live. We'll contact you on {profile.business?.contactPhone || "your phone"}.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
                <Field label="When suits you for a call or visit?" hint="E.g. “weekdays after 2pm” or “Monday morning at the hotel”.">
                  <input className="input" value={when} onChange={(e) => setWhen(e.target.value)} placeholder="Weekdays after 2pm" />
                </Field>
                <button className="btn-primary" disabled={asking || !targets.length} onClick={askTeam}>
                  {asking ? <Loader2 className="h-4 w-4 animate-spin" /> : <Handshake className="h-4 w-4" />} Request setup
                </button>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}

function ModeCard({ active, onClick, Icon, title, body }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "group rounded-2xl bg-white/80 p-4 text-left ring-1 transition-all duration-300 hover:-translate-y-0.5",
        active ? "ring-2 ring-sunset-flame" : "ring-ink-900/[0.08]",
      )}
    >
      <span className={clsx("grid h-9 w-9 place-items-center rounded-xl transition-transform duration-500 ease-spring group-hover:rotate-[-8deg]", active ? "bg-sunset text-white" : "bg-sunset-soft text-sunset-flame")}>
        <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
      </span>
      <div className="mt-3 font-semibold text-ink-900">{title}</div>
      <p className="mt-1 text-[13px] text-ink-500">{body}</p>
    </button>
  );
}

// ── Step 2: business ────────────────────────────────────────────────────────

function BusinessStep({ b, set }) {
  return (
    <Card
      title="Your business"
      sub="Booking sites check who owns the property. Use the hotel's own email: it becomes your login on every site."
    >
      <div className="mb-4 flex gap-2">
        {[
          ["company", "Company (PT / CV)"],
          ["individual", "Individual owner"],
        ].map(([v, l]) => (
          <button
            key={v}
            type="button"
            onClick={() => set({ entityType: v })}
            className={clsx("rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all", b.entityType === v ? "bg-ink-950 text-white" : "bg-white ring-1 ring-ink-900/10")}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={b.entityType === "individual" ? "Owner's full legal name" : "Legal company name"}>
          <input className="input" value={b.legalName || ""} onChange={(e) => set({ legalName: e.target.value })} placeholder={b.entityType === "individual" ? "As on your KTP / passport" : "PT Contoh Bali Indah"} />
        </Field>
        <Field label="Owner or manager name">
          <input className="input" value={b.ownerName || ""} onChange={(e) => set({ ownerName: e.target.value })} />
        </Field>
        <Field label="Hotel email (login on the sites)">
          <input className="input" type="email" value={b.contactEmail || ""} onChange={(e) => set({ contactEmail: e.target.value })} placeholder="stay@yourhotel.com" />
        </Field>
        <Field label="Hotel phone / WhatsApp">
          <input className="input" value={b.contactPhone || ""} onChange={(e) => set({ contactPhone: e.target.value })} placeholder="+62 812 …" />
        </Field>
        <Field label="Business licence (NIB)" hint="Optional for individuals, recommended for companies.">
          <input className="input" value={b.licenseNumber || ""} onChange={(e) => set({ licenseNumber: e.target.value })} />
        </Field>
        <Field label="Tax ID (NPWP)" hint="Expedia asks for it. Optional elsewhere.">
          <input className="input" value={b.taxId || ""} onChange={(e) => set({ taxId: e.target.value })} />
        </Field>
        <Field label="Registered address" className="sm:col-span-2" hint="Only if different from the property address.">
          <input className="input" value={b.registeredAddress || ""} onChange={(e) => set({ registeredAddress: e.target.value })} />
        </Field>
        <Field label="Year opened">
          <input className="input" type="number" value={b.yearOpened ?? ""} onChange={(e) => set({ yearOpened: e.target.value })} placeholder="2026" />
        </Field>
        <Field label="Total number of rooms">
          <input className="input" type="number" value={b.totalRooms ?? ""} onChange={(e) => set({ totalRooms: e.target.value })} />
        </Field>
      </div>
      <p className="mt-4 rounded-xl bg-ink-900/[0.03] px-3.5 py-2.5 text-[12px] text-ink-600">
        🔒 Botlify never asks for ID scans or bank details. You enter those directly on each booking site's own secure page.
      </p>
    </Card>
  );
}

// ── Step 3: property ────────────────────────────────────────────────────────

function PropertyStep({ p, set, mapInput, setMapInput }) {
  const hasPin = Number.isFinite(p.latitude) && Number.isFinite(p.longitude);
  const applyPin = () => {
    const ll = parseLatLng(mapInput);
    if (!ll) {
      toast.error("Paste a Google Maps link with coordinates, or type “-8.65, 115.13”.");
      return;
    }
    set({ latitude: ll.lat, longitude: ll.lng });
    toast.success("Map pin set");
  };
  return (
    <Card title="Your property" sub="Write the name and address exactly as guests should see them.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Property name">
          <input className="input" value={p.name || ""} onChange={(e) => set({ name: e.target.value })} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Type">
            <select className="input capitalize" value={p.propertyType || "hotel"} onChange={(e) => set({ propertyType: e.target.value })}>
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Stars">
            <select className="input" value={p.starRating || 0} onChange={(e) => set({ starRating: Number(e.target.value) })}>
              <option value={0}>Not rated</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} ★
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Street address" className="sm:col-span-2">
          <input className="input" value={p.address || ""} onChange={(e) => set({ address: e.target.value })} placeholder="Jl. Pantai Batu Bolong No. 12" />
        </Field>
        <Field label="Town / area">
          <input className="input" value={p.city || ""} onChange={(e) => set({ city: e.target.value })} placeholder="Canggu" />
        </Field>
        <Field label="Province / region">
          <input className="input" value={p.state || ""} onChange={(e) => set({ state: e.target.value })} placeholder="Bali" />
        </Field>
        <Field label="Postcode">
          <input className="input" value={p.zipCode || ""} onChange={(e) => set({ zipCode: e.target.value })} />
        </Field>
        <Field label="Country">
          <input className="input" value={p.country || ""} onChange={(e) => set({ country: e.target.value })} />
        </Field>
        <Field label="Currency for prices">
          <select className="input" value={p.currency || "IDR"} onChange={(e) => set({ currency: e.target.value })}>
            {["IDR", "USD", "EUR", "AUD", "SGD", "MYR", "THB", "GBP"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Front desk phone">
          <input className="input" value={p.phone || ""} onChange={(e) => set({ phone: e.target.value })} />
        </Field>
      </div>

      <div className="mt-5 rounded-2xl bg-white/70 p-4 ring-1 ring-ink-900/[0.06]">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-900">
          <MapPin className="h-4 w-4 text-sunset-flame" /> Map pin
          {hasPin && (
            <span className="badge-green ml-1">
              {p.latitude.toFixed(5)}, {p.longitude.toFixed(5)}
            </span>
          )}
        </div>
        <p className="mt-1 text-[12px] text-ink-500">
          Open Google Maps, find your entrance, then copy the link from the address bar (or long-press the spot and copy the numbers) and paste it here.
        </p>
        <div className="mt-2 flex gap-2">
          <input className="input" value={mapInput} onChange={(e) => setMapInput(e.target.value)} placeholder="https://www.google.com/maps/@-8.6478,115.1385,17z" />
          <button type="button" className="btn-secondary shrink-0" onClick={applyPin}>
            Set pin
          </button>
        </div>
      </div>
    </Card>
  );
}

// ── Step 4: rooms ───────────────────────────────────────────────────────────

function RoomsStep({ rooms, setRooms, currency }) {
  const upd = (i, f) => setRooms((rs) => rs.map((r, j) => (j === i ? { ...r, ...f } : r)));
  const remove = async (i) => {
    const r = rooms[i];
    if (r._id) {
      try {
        await api.put(`/hotel/rooms/${r._id}`, { active: false });
      } catch {
        toast.error("Couldn't remove that room.");
        return;
      }
    }
    setRooms((rs) => rs.filter((_, j) => j !== i));
  };
  return (
    <div className="space-y-4">
      <Card
        title="Room types"
        sub="One entry per kind of room, e.g. “Deluxe Double, Garden View” with 6 rooms. Booking sites sell room types, not room numbers."
      >
        {!rooms.length && <p className="text-[13px] text-ink-500">No room types yet. Add your first one.</p>}
        <div className="space-y-4">
          {rooms.map((r, i) => (
            <div key={r._id || `new-${i}`} className="rounded-2xl bg-white/80 p-4 ring-1 ring-ink-900/[0.07]">
              <div className="flex items-start gap-3">
                <Field label="Room type name" className="flex-1">
                  <input className="input" value={r.name} onChange={(e) => upd(i, { name: e.target.value })} placeholder="Deluxe Double, Garden View" />
                </Field>
                <button type="button" className="btn-ghost mt-6 !px-2.5 text-red-600" onClick={() => remove(i)} aria-label="Remove room type">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Field label="How many rooms">
                  <input className="input" type="number" min={1} value={r.unitsCount} onChange={(e) => upd(i, { unitsCount: e.target.value })} />
                </Field>
                <Field label="Max guests">
                  <input className="input" type="number" min={1} value={r.maxOccupancy} onChange={(e) => upd(i, { maxOccupancy: e.target.value, maxAdults: e.target.value })} />
                </Field>
                <Field label="Size (m²)">
                  <input className="input" type="number" min={1} value={r.sizeSqm} onChange={(e) => upd(i, { sizeSqm: e.target.value })} />
                </Field>
                <Field label={`Price / night (${currency || "IDR"})`}>
                  <input className="input" type="number" min={0} value={r.baseRate} onChange={(e) => upd(i, { baseRate: e.target.value })} />
                </Field>
                <Field label="Beds" className="col-span-2">
                  <input className="input" list="bed-options" value={r.bedConfig} onChange={(e) => upd(i, { bedConfig: e.target.value })} placeholder="1 king bed" />
                </Field>
                <Field label="Bathroom">
                  <select className="input" value={r.bathroom} onChange={(e) => upd(i, { bathroom: e.target.value })}>
                    <option value="private">Private</option>
                    <option value="ensuite">En-suite</option>
                    <option value="shared">Shared</option>
                  </select>
                </Field>
                <Field label="Breakfast">
                  <select
                    className="input"
                    value={r.breakfast?.included ? "yes" : "no"}
                    onChange={(e) => upd(i, { breakfast: { ...r.breakfast, included: e.target.value === "yes" } })}
                  >
                    <option value="yes">Included</option>
                    <option value="no">Not included</option>
                  </select>
                </Field>
              </div>
              <div className="mt-3">
                <span className="label">Room amenities</span>
                <Chips options={ROOM_AMENITIES} value={r.amenities} onChange={(v) => upd(i, { amenities: v })} />
              </div>
            </div>
          ))}
        </div>
        <datalist id="bed-options">
          {BED_OPTIONS.map((b) => (
            <option key={b} value={b} />
          ))}
        </datalist>
        <button type="button" className="btn-secondary mt-4" onClick={() => setRooms((rs) => [...rs, blankRoom()])}>
          <Plus className="h-4 w-4" /> Add a room type
        </button>
      </Card>
    </div>
  );
}

// ── Step 5: facilities ──────────────────────────────────────────────────────

function AmenitiesStep({ p, set }) {
  const n = (p.amenities || []).length;
  return (
    <Card title="Facilities" sub={`Tick everything guests can use. Listings with more facilities rank higher. ${n} selected.`}>
      <Chips options={PROPERTY_AMENITIES} value={p.amenities || []} onChange={(v) => set({ amenities: v })} />
    </Card>
  );
}

// ── Step 6: policies ────────────────────────────────────────────────────────

function PoliciesStep({ p, set, pol, setPol }) {
  const rules = p.rules || {};
  const setRule = (f) => set({ rules: { ...rules, ...f } });
  return (
    <div className="space-y-5">
      <Card title="Check-in and check-out">
        <div className="grid grid-cols-3 gap-3">
          <Field label="Check-in from">
            <input className="input" type="time" value={p.checkInTime || "14:00"} onChange={(e) => set({ checkInTime: e.target.value })} />
          </Field>
          <Field label="Check-in until">
            <input className="input" type="time" value={pol.checkInUntil || "22:00"} onChange={(e) => setPol({ checkInUntil: e.target.value })} />
          </Field>
          <Field label="Check-out until">
            <input className="input" type="time" value={p.checkOutTime || "11:00"} onChange={(e) => set({ checkOutTime: e.target.value })} />
          </Field>
        </div>
      </Card>

      <Card title="Cancellation" sub="New listings get more first bookings with Flexible or Moderate.">
        <div className="grid gap-3 sm:grid-cols-2">
          {CANCELLATION_OPTIONS.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => setPol({ cancellation: o.value })}
              className={clsx(
                "rounded-2xl bg-white/80 p-3.5 text-left ring-1 transition-all duration-300 hover:-translate-y-0.5",
                pol.cancellation === o.value ? "ring-2 ring-sunset-flame" : "ring-ink-900/[0.08]",
              )}
            >
              <div className="font-semibold text-ink-900">{o.label}</div>
              <p className="mt-0.5 text-[12px] text-ink-500">{o.body}</p>
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Field label="Payment">
            <select className="input" value={pol.prepayment || "none"} onChange={(e) => setPol({ prepayment: e.target.value })}>
              <option value="none">Guests pay at the property</option>
              <option value="deposit">Deposit before arrival</option>
              <option value="full">Full payment before arrival</option>
            </select>
          </Field>
          <Field label="Minimum stay (nights)">
            <input className="input" type="number" min={1} max={30} value={pol.minStayNights || 1} onChange={(e) => setPol({ minStayNights: e.target.value })} />
          </Field>
        </div>
      </Card>

      <Card title="House rules">
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Toggle label="Children welcome" checked={rules.childrenWelcome !== false} onChange={(v) => setRule({ childrenWelcome: v })} />
          <Toggle label="Pets allowed" checked={rules.petsAllowed} onChange={(v) => setRule({ petsAllowed: v })} />
          <Toggle label="Smoking allowed" checked={rules.smokingAllowed} onChange={(v) => setRule({ smokingAllowed: v })} />
          <Toggle label="Parties / events allowed" checked={rules.partiesAllowed} onChange={(v) => setRule({ partiesAllowed: v })} />
          <Toggle label="Prices include tax and service" checked={pol.taxesIncluded !== false} onChange={(v) => setPol({ taxesIncluded: v })} />
          <Toggle label="Airbnb Instant Book" checked={pol.instantBook !== false} onChange={(v) => setPol({ instantBook: v })} />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="Quiet hours">
            <input className="input" value={rules.quietHours || ""} onChange={(e) => setRule({ quietHours: e.target.value })} placeholder="22:00 - 07:00" />
          </Field>
          <Field label="Children pay adult rate from age">
            <input className="input" type="number" min={0} max={18} value={rules.childAgeLimit ?? 12} onChange={(e) => setRule({ childAgeLimit: Number(e.target.value) })} />
          </Field>
        </div>
      </Card>
    </div>
  );
}

// ── Step 7: photos ──────────────────────────────────────────────────────────

function PhotosStep({ p, set, rooms, setRooms }) {
  const n = (p.photos || []).filter((x) => x.url).length;
  return (
    <div className="space-y-5">
      <Card
        title="Property photos"
        sub={`Booking.com ranks listings with 24+ photos higher. Airbnb needs at least 5. You have ${n}. Put your best photo first.`}
      >
        <div className="mb-4 grid gap-2 text-[12px] text-ink-600 sm:grid-cols-3">
          {["Landscape, in daylight, lights on", "Pool, entrance, lobby, views, breakfast", "No watermarks, logos or phone numbers"].map((t) => (
            <div key={t} className="flex items-start gap-1.5 rounded-xl bg-white/70 px-3 py-2 ring-1 ring-ink-900/[0.05]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" /> {t}
            </div>
          ))}
        </div>
        <PhotoUploader photos={p.photos || []} onChange={(photos) => set({ photos })} max={40} label="Property photos" hint="Drag to reorder. The first photo is your cover." />
      </Card>
      {rooms.length > 0 && (
        <Card title="Room photos" sub="At least one per room type: the bed, the bathroom and the view.">
          <div className="space-y-5">
            {rooms.map((r, i) => (
              <PhotoUploader
                key={r._id || i}
                compact
                photos={r.photos || []}
                max={15}
                label={r.name || `Room type ${i + 1}`}
                hint=""
                required
                onChange={(photos) => setRooms((rs) => rs.map((x, j) => (j === i ? { ...x, photos } : x)))}
              />
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

// ── Step 8: listing text ────────────────────────────────────────────────────

function ContentStep({ c, set, onGenerated }) {
  const [tone, setTone] = useState("");
  const [busy, setBusy] = useState(false);
  const generate = async () => {
    setBusy(true);
    try {
      const { data } = await api.post("/listing/generate", { tone });
      onGenerated(data);
      toast.success(data.ai ? "Draft written. Read it over and edit anything." : "Draft created from your details. Edit it to add your own touch.");
    } catch (e) {
      toast.error(errMsg(e, "Couldn't write the draft."));
    } finally {
      setBusy(false);
    }
  };
  const counter = (v, max) => (
    <span className={clsx("float-right text-[11px] tabular-nums", (v || "").length > max ? "text-red-600" : "text-ink-400")}>
      {(v || "").length}/{max}
    </span>
  );
  return (
    <div className="space-y-5">
      <Spotlight className="card relative overflow-hidden p-5 sm:p-6">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sunset opacity-[0.12] blur-3xl" />
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink-950">Let the AI write your listing</h2>
            <p className="mt-0.5 text-[13px] text-ink-500">
              Written from your rooms, facilities and rules, in English and Bahasa Indonesia. It never invents facilities you don't have.
            </p>
            <input className="input mt-3" value={tone} onChange={(e) => setTone(e.target.value)} placeholder="Optional: who it's for, e.g. “couples, romantic, quiet rice-field views”" />
          </div>
          <button className="btn-primary shrink-0" disabled={busy} onClick={generate}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
            {c.description ? "Rewrite" : "Write it for me"}
          </button>
        </div>
      </Spotlight>

      <Card title="Listing text" sub="Booking sites don't allow phone numbers, emails or website links in the text.">
        <div className="space-y-4">
          <Field label={<>Headline for Booking.com {counter(c.headline, 120)}</>}>
            <input className="input" value={c.headline || ""} onChange={(e) => set({ headline: e.target.value })} />
          </Field>
          <Field label={<>Airbnb title {counter(c.airbnbTitle, 50)}</>}>
            <input className="input" value={c.airbnbTitle || ""} maxLength={50} onChange={(e) => set({ airbnbTitle: e.target.value })} />
          </Field>
          <Field label={<>Description (English) {counter(c.description, 4000)}</>}>
            <textarea className="textarea min-h-[180px]" value={c.description || ""} onChange={(e) => set({ description: e.target.value })} />
          </Field>
          <Field label={<>Deskripsi (Bahasa Indonesia) {counter(c.descriptionLocal, 4000)}</>}>
            <textarea className="textarea min-h-[140px]" value={c.descriptionLocal || ""} onChange={(e) => set({ descriptionLocal: e.target.value })} />
          </Field>
          <Field label="The neighbourhood">
            <textarea className="textarea min-h-[80px]" value={c.neighbourhood || ""} onChange={(e) => set({ neighbourhood: e.target.value })} />
          </Field>
          <Field label="House rules (Airbnb)">
            <textarea className="textarea min-h-[100px]" value={c.houseRulesText || ""} onChange={(e) => set({ houseRulesText: e.target.value })} />
          </Field>
        </div>
      </Card>
    </div>
  );
}

// ── Step 9: go live ─────────────────────────────────────────────────────────

const CANCEL_LABEL = Object.fromEntries(CANCELLATION_OPTIONS.map((o) => [o.value, `${o.label}: ${o.body}`]));

/** Copy-ready values for the go-live guide, keyed like GO_LIVE_STEPS[].copy. */
function copyFields(data, profile) {
  const p = data.property || {};
  const b = profile.business || {};
  const c = profile.content || {};
  const pol = profile.policies || {};
  const r = p.rules || {};
  const rooms = (data.rooms || []).map(
    (x) =>
      `${x.name}: ${x.unitsCount || 1} room(s), up to ${x.maxOccupancy || 2} guests, ${x.bedConfig || "beds ?"}` +
      `${x.sizeSqm ? `, ${x.sizeSqm} m²` : ""}, ${x.baseRate || "?"} ${x.currency || p.currency || ""}/night` +
      `${x.breakfast?.included ? ", breakfast included" : ""}`,
  );
  return {
    contactEmail: { label: "Login email", value: b.contactEmail },
    ownerName: { label: "Owner / manager", value: b.ownerName },
    contactPhone: { label: "Phone", value: b.contactPhone },
    legalName: { label: "Legal name", value: b.legalName },
    licenseNumber: { label: "Licence (NIB)", value: b.licenseNumber },
    taxId: { label: "Tax ID (NPWP)", value: b.taxId },
    name: { label: "Property name", value: p.name },
    address: { label: "Address", value: [p.address, p.city, p.state, p.zipCode, p.country].filter(Boolean).join(", ") },
    rooms: { label: "Room types", value: rooms.join("\n") },
    amenities: { label: "Facilities", value: (p.amenities || []).join(", ") },
    headline: { label: "Headline", value: c.headline },
    airbnbTitle: { label: "Airbnb title", value: c.airbnbTitle },
    description: { label: "Description", value: c.description },
    houseRulesText: { label: "House rules", value: c.houseRulesText },
    policies: {
      label: "Policies",
      value: [
        `Check-in ${p.checkInTime || "14:00"}–${pol.checkInUntil || "22:00"}, check-out by ${p.checkOutTime || "11:00"}`,
        `Cancellation: ${CANCEL_LABEL[pol.cancellation] || "-"}`,
        `Children ${r.childrenWelcome === false ? "not allowed" : "welcome"}, pets ${r.petsAllowed ? "allowed" : "not allowed"}, smoking ${r.smokingAllowed ? "allowed" : "not allowed"}`,
      ].join("\n"),
    },
  };
}

function GoLiveStep({ data, profile, onChange, goTo }) {
  const targets = profile.targets?.length ? profile.targets : ["booking_com", "airbnb"];
  const [open, setOpen] = useState(targets[0]);
  const fields = useMemo(() => copyFields(data, profile), [data, profile]);
  const readiness = data.readiness;

  const downloadPack = async () => {
    try {
      const res = await api.get("/listing/pack", { responseType: "blob" });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(data.property?.name || "listing").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-listing-pack.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error("Couldn't download the pack.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Readiness per site */}
      <div className="grid gap-3 sm:grid-cols-2">
        {readiness.sites.map((s) => (
          <div key={s.ota} className="card p-4">
            <div className="flex items-center gap-3">
              <ScoreRing value={s.score} size={42} />
              <div>
                <div className="font-semibold text-ink-900">{s.label}</div>
                <div className={clsx("text-[12px]", s.ready ? "text-emerald-700" : "text-amber-700")}>
                  {s.ready ? "Everything it needs is ready" : `${s.missing.length} thing${s.missing.length === 1 ? "" : "s"} left`}
                </div>
              </div>
            </div>
            {(s.missing.length > 0 || s.warnings.length > 0) && (
              <ul className="mt-3 space-y-1">
                {s.missing.map((m) => (
                  <li key={m.key}>
                    <button className="group flex w-full items-center gap-2 text-left text-[12.5px] text-ink-700 hover:text-ink-950" onClick={() => goTo(m.step)}>
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span className="flex-1">{m.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </button>
                  </li>
                ))}
                {s.warnings.map((m) => (
                  <li key={m.key}>
                    <button className="flex w-full items-center gap-2 text-left text-[12.5px] text-ink-500 hover:text-ink-800" onClick={() => goTo(m.step)}>
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink-300" />
                      <span className="flex-1">Recommended: {m.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button className="btn-secondary" onClick={downloadPack}>
          <Download className="h-4 w-4" /> Download listing pack
        </button>
        <span className="text-[12px] text-ink-500">Everything in one file. Handy to keep open while you fill in each site.</span>
      </div>

      {/* Per-site guide */}
      {targets.map((ota) => (
        <SiteGuide
          key={ota}
          ota={ota}
          open={open === ota}
          onToggle={() => setOpen(open === ota ? null : ota)}
          site={(profile.sites || []).find((s) => s.ota === ota) || { ota, status: "not_started" }}
          ready={readiness.sites.find((s) => s.ota === ota)?.ready}
          fields={fields}
          onChange={onChange}
        />
      ))}
    </div>
  );
}

function SiteGuide({ ota, open, onToggle, site, ready, fields, onChange }) {
  const meta = siteByOta(ota);
  const steps = GO_LIVE_STEPS[ota] || [];
  const [id, setId] = useState(site.otaHotelId || "");
  const [busy, setBusy] = useState(false);
  const stateIdx = SITE_STATES.findIndex((s) => s.value === site.status);

  const setStatus = async (status, extra = {}) => {
    setBusy(true);
    try {
      const { data } = await api.patch(`/listing/sites/${ota}`, { status, ...extra });
      onChange(data);
    } catch (e) {
      toast.error(errMsg(e, "Couldn't update."));
    } finally {
      setBusy(false);
    }
  };

  const connect = async () => {
    const clean = id.trim();
    if (!/^\d{3,20}$/.test(clean)) {
      toast.error(meta.idHint);
      return;
    }
    setBusy(true);
    try {
      if (meta.connect === "auto") {
        await api.post("/hotel/wubook/sites", { ota, otaHotelId: clean });
        const { data } = await api.patch(`/listing/sites/${ota}`, { status: "connected", otaHotelId: clean });
        onChange(data);
        toast.success(`${meta.name} connection started. Follow the approval step on Channels.`);
      } else {
        const { data } = await api.patch(`/listing/sites/${ota}`, {
          status: "live",
          otaHotelId: clean,
          note: "Waiting for the Botlify team to connect",
        });
        onChange(data);
        toast.success("Saved. Our team will connect it within one working day.");
      }
    } catch (e) {
      toast.error(errMsg(e, "Couldn't start the connection."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card overflow-hidden">
      <button className="flex w-full items-center gap-3 p-4 text-left sm:p-5" onClick={onToggle}>
        <span className={clsx("grid h-10 w-10 place-items-center rounded-xl text-sm font-bold", meta.tint)}>{meta.name[0]}</span>
        <div className="min-w-0 flex-1">
          <div className="font-display text-[16px] font-semibold tracking-[-0.02em] text-ink-950">{meta.name}</div>
          <div className="text-[12px] text-ink-500">{SITE_STATES[stateIdx]?.label || "Not started"}</div>
        </div>
        {site.status === "connected" ? (
          <span className="badge-green inline-flex items-center gap-1.5">
            <PulseDot color="bg-emerald-500" /> Connected
          </span>
        ) : site.status === "live" ? (
          <span className="badge-blue">Live</span>
        ) : site.status === "submitted" ? (
          <span className="badge-yellow">In review</span>
        ) : ready ? (
          <span className="badge-brand">Ready</span>
        ) : (
          <span className="badge-gray">Prepare first</span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="overflow-hidden">
            <div className="border-t border-ink-900/[0.06] p-4 sm:p-5">
              {/* Progress */}
              <div className="mb-5 flex items-center gap-1.5">
                {SITE_STATES.map((s, i) => (
                  <div key={s.value} className="flex-1">
                    <div className={clsx("h-1.5 rounded-full transition-colors", i <= stateIdx ? "bg-sunset" : "bg-ink-900/[0.08]")} />
                    <div className={clsx("mt-1 hidden text-[10.5px] sm:block", i <= stateIdx ? "text-ink-800" : "text-ink-400")}>{s.label}</div>
                  </div>
                ))}
              </div>

              {site.status === "not_started" && (
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <a href={meta.signupUrl} target="_blank" rel="noreferrer" className="btn-primary">
                    Open {meta.name} signup <ExternalLink className="h-4 w-4" />
                  </a>
                  <button className="btn-secondary" disabled={busy} onClick={() => setStatus("account_created")}>
                    I've created my account
                  </button>
                </div>
              )}

              <ol className="space-y-3">
                {steps.map((st, i) => (
                  <li key={i} className="rounded-2xl bg-white/70 p-3.5 ring-1 ring-ink-900/[0.05]">
                    <div className="flex items-start gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-sunset-soft text-[11px] font-semibold text-sunset-flame">{i + 1}</span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13.5px] font-semibold text-ink-900">{st.title}</div>
                        <p className="mt-0.5 text-[12.5px] text-ink-600">{st.body}</p>
                        {st.copy?.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {st.copy.map((k) => {
                              const f = fields[k];
                              const empty = !f?.value;
                              return (
                                <button
                                  key={k}
                                  disabled={empty}
                                  onClick={() => copy(f.value, `${f.label} copied`)}
                                  className={clsx(
                                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-all active:scale-95",
                                    empty ? "bg-ink-900/[0.04] text-ink-400" : "bg-ink-950 text-white hover:-translate-y-0.5",
                                  )}
                                  title={empty ? "Fill this in first" : f.value}
                                >
                                  <ClipboardCopy className="h-3 w-3" /> {f?.label || k}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-4 text-[12px] text-ink-500">{meta.review}</p>

              {/* Status controls */}
              <div className="mt-4 rounded-2xl bg-sunset-soft p-4">
                {["not_started", "account_created"].includes(site.status) && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[13px] text-ink-800">Finished the steps and submitted?</span>
                    <button className="btn-secondary" disabled={busy} onClick={() => setStatus("submitted")}>
                      Mark as submitted
                    </button>
                  </div>
                )}
                {["submitted", "live"].includes(site.status) && (
                  <div>
                    <div className="text-[13px] font-semibold text-ink-900">Approved? Connect it to Botlify</div>
                    <p className="mt-0.5 text-[12px] text-ink-600">{meta.idHint} Rooms, prices and guest messages then sync automatically.</p>
                    <div className="mt-2 flex gap-2">
                      <input className="input font-mono" value={id} onChange={(e) => setId(e.target.value.replace(/\D/g, ""))} placeholder="Hotel / listing ID" />
                      <button className="btn-primary shrink-0" disabled={busy} onClick={connect}>
                        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Connect
                      </button>
                    </div>
                    {site.note && <p className="mt-2 text-[12px] text-ink-600">{site.note}</p>}
                  </div>
                )}
                {site.status === "connected" && (
                  <div className="flex items-start gap-2 text-[13px] text-ink-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      Connected{site.otaHotelId ? <> (ID <span className="font-mono">{site.otaHotelId}</span>)</> : null}. Track the final approval in{" "}
                      <a className="font-semibold underline" href="/dashboard/settings?tab=channels">
                        Channels
                      </a>
                      .
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
