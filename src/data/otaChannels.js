/**
 * Canonical OTA / booking-channel list — ONE source of truth.
 *
 * Botlify distributes to these channels through its connectivity partner
 * (Channex). We name the 10 the product treats as first-class booking sources
 * and state the rest honestly as "50+ more" through the same connection.
 *
 * Honest-claims rule: we connect *via a connectivity partner*. Say "60+
 * channels", never "every OTA in the world", and never imply a direct
 * partnership with an OTA we don't have one with.
 *
 * Brand marks live in `@/components/OtaLogo` — original inline-SVG
 * recreations in each brand's colour, keyed by the `key` field below. We don't
 * ship the OTAs' real trademarked logos and never hotlink them.
 *
 * `short` is the legacy initials fallback, kept so a consumer that predates
 * OtaLogo still renders; `tint` is the chip background.
 */

/** The 10 named channels, in the order we always show them. */
export const OTA_CHANNELS = [
  {
    key: "booking",
    name: "Booking.com",
    short: "B",
    tint: "bg-blue-50 text-blue-700 border-blue-100",
  },
  {
    key: "airbnb",
    name: "Airbnb",
    short: "A",
    tint: "bg-rose-50 text-rose-700 border-rose-100",
  },
  {
    key: "agoda",
    name: "Agoda",
    short: "Ag",
    tint: "bg-indigo-50 text-indigo-700 border-indigo-100",
  },
  {
    key: "expedia",
    name: "Expedia",
    short: "E",
    tint: "bg-amber-50 text-amber-700 border-amber-100",
  },
  {
    key: "vrbo",
    name: "Vrbo",
    short: "V",
    tint: "bg-sky-50 text-sky-700 border-sky-100",
  },
  {
    key: "traveloka",
    name: "Traveloka",
    short: "Tr",
    tint: "bg-cyan-50 text-cyan-700 border-cyan-100",
  },
  {
    key: "tiket",
    name: "Tiket.com",
    short: "Ti",
    tint: "bg-teal-50 text-teal-700 border-teal-100",
  },
  {
    key: "trip",
    name: "Trip.com",
    short: "Tc",
    tint: "bg-violet-50 text-violet-700 border-violet-100",
  },
  {
    key: "hostelworld",
    name: "Hostelworld",
    short: "Hw",
    tint: "bg-orange-50 text-orange-700 border-orange-100",
  },
  {
    key: "google",
    name: "Google Hotel Ads",
    short: "G",
    tint: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
];

/**
 * The channels we can actually connect a hotel to TODAY.
 *
 * Channex carries 60+, but only these three are approved for the full
 * two-way integration — calendar, rates, reservations AND guest messaging.
 * Onboarding shows only these, because a logo a hotelier cannot connect on
 * the day they sign up is a promise we haven't kept yet.
 *
 * The wider list stays for marketing pages, where it is a roadmap claim
 * rather than something the hotelier is about to click.
 */
// The six sites that are full two-way connections in BOTH channel managers
// Botlify runs on (Beds24 today, Nobeds later). Mirrors the backend's
// config/otaCatalog.js; add a site only after confirming it in both.
export const LIVE_OTA_KEYS = ["booking", "airbnb", "expedia", "trip", "agoda", "hostelworld"];

/** Sites where the AI replies to guests. The rest sync rooms, rates and bookings. */
export const AI_OTA_KEYS = ["booking", "airbnb"];

/** The live channels, in display order. */
export const LIVE_OTA_CHANNELS = LIVE_OTA_KEYS.map((k) =>
  OTA_CHANNELS.find((c) => c.key === k),
).filter(Boolean);

/** "Booking.com, Airbnb and Expedia" — for prose. */
export const LIVE_OTA_NAMES = (() => {
  const names = LIVE_OTA_CHANNELS.map((c) => c.name);
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
})();

/** Headline figure used in copy — the count of LIVE channels, never a roadmap number. */
export const CHANNEL_TOTAL_LABEL = String(LIVE_OTA_KEYS.length);

/** Copy for the trailing "and 50 more" chip / phrase. */
export const MORE_CHANNELS_LABEL = "more coming soon";

/** Longer form for prose, e.g. "…plus 50+ more through one connection." */
export const MORE_CHANNELS_PHRASE = "more booking sites coming soon";

/**
 * Comma-joined channel names.
 * @param {number} [limit] only the first N names (undefined = all 10)
 * @param {boolean} [withMore] append " and 50 more"
 */
export function channelNames(limit, withMore = false) {
  const list = OTA_CHANNELS.slice(0, limit ?? OTA_CHANNELS.length).map(
    (c) => c.name,
  );
  const joined =
    list.length > 1
      ? `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`
      : list[0] || "";
  return withMore ? `${joined} — ${MORE_CHANNELS_PHRASE}` : joined;
}

/** e.g. "Booking.com, Airbnb and Expedia" */
export const CHANNEL_COUNT_PHRASE = LIVE_OTA_NAMES;
