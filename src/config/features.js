/**
 * Product feature flags (Dec 2026 focus: OTA channel manager + AI messaging +
 * Creem billing). Hidden features keep their code; set the Vercel env var to
 * "true" to bring one back. Mirrors backend/src/config/features.js.
 *
 *   VITE_FEATURE_WHATSAPP        WhatsApp as a guest channel (ON by default; "false" hides it)
 *   VITE_FEATURE_TRANSFERS       airport pickup / taxi service
 *   VITE_FEATURE_WEBSITE         hotel websites
 *   VITE_FEATURE_GUEST_PAYMENTS  guests pay online
 *   VITE_FEATURE_EXTRAS          services / extras catalog in Settings
 */
const on = (v) => String(v || "").toLowerCase() === "true";
const env = import.meta.env;

export const FEATURES = {
  // On unless VITE_FEATURE_WHATSAPP is set to "false".
  whatsapp: String(env.VITE_FEATURE_WHATSAPP || "true").toLowerCase() !== "false",
  transfers: on(env.VITE_FEATURE_TRANSFERS),
  website: on(env.VITE_FEATURE_WEBSITE),
  guestPayments: on(env.VITE_FEATURE_GUEST_PAYMENTS),
  extras: on(env.VITE_FEATURE_EXTRAS),
};

/** The booking sites Botlify connects, in display order. */
export const OTA_SITES = ["Booking.com", "Airbnb", "Trip.com", "Expedia"];
