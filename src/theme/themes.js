/**
 * Botlify designs (themes). Every colour in the app is a CSS variable holding
 * an RGB triplet ("255 79 18"); Tailwind's brand / ink / neutral / night /
 * sunset / black colours read those variables (tailwind.config.js). Picking a
 * design rewrites the variables on <html>, so the WHOLE product (marketing,
 * auth, onboarding, dashboard, admin) changes at once with no reload.
 *
 * Each design is defined by a handful of base colours; the full 50–950 scales
 * are derived here. No design uses black: the "darkest" colour (`deep`) is a
 * rich, warm tone, used for headings, dark bands and the sidebar.
 *
 * The chosen design is set in /admin → Design (stored on the server, see
 * GET /api/public/theme) and cached in localStorage so pages paint in the right
 * colours before the network answers. `?theme=<id>` previews any design.
 */

export const THEMES = [
  {
    id: "ember",
    name: "Ember",
    tagline: "Fiery orange-red, warm cream canvas. Bold and energetic.",
    brand: "#FF4F12",
    fire: ["#FFC93C", "#FF6B1A", "#E8261C"],
    deep: "#5E1A08",
    canvas: "#FFF8F2",
  },
  {
    id: "inferno",
    name: "Inferno",
    tagline: "Crimson into magenta. Dramatic, premium, nightlife energy.",
    brand: "#E8283F",
    fire: ["#FFB03A", "#F2384A", "#B5135F"],
    deep: "#5E1030",
    canvas: "#FFF6F7",
  },
  {
    id: "saffron",
    name: "Saffron",
    tagline: "Golden sunrise yellows and amber. Bright, friendly, tropical.",
    brand: "#E57A00",
    fire: ["#FFE36E", "#FFAE1F", "#F06A0F"],
    deep: "#5A3206",
    canvas: "#FFFBF0",
  },
  {
    id: "coral",
    name: "Coral Sunrise",
    tagline: "Soft coral and peach. Calm, hospitable, boutique-hotel feel.",
    brand: "#FF5A55",
    fire: ["#FFD08A", "#FF8A5C", "#FF4F6D"],
    deep: "#6A2840",
    canvas: "#FFF7F4",
  },
  {
    id: "copper",
    name: "Copper",
    tagline: "Terracotta and burnt copper. Earthy, crafted, villa luxury.",
    brand: "#C9502A",
    fire: ["#F5B160", "#DE6A2E", "#A93A1C"],
    deep: "#5E3220",
    canvas: "#FBF6F1",
  },
];

export const DEFAULT_THEME = "ember";
export const themeById = (id) => THEMES.find((t) => t.id === id) || THEMES[0];

// ── Colour math ────────────────────────────────────────────────────────────
const hex = (h) => {
  const s = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
};
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)); // t=0 → a, t=1 → b
const WHITE = [255, 255, 255];
const trip = (rgb) => rgb.join(" ");

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

/** Brand scale: lighter steps mix toward white, darker steps toward `deep`. */
function brandScale(brand, deep) {
  const b = hex(brand);
  const d = hex(deep);
  const w = { 50: 0.93, 100: 0.86, 200: 0.72, 300: 0.52, 400: 0.26 };
  const k = { 600: 0.14, 700: 0.32, 800: 0.5, 900: 0.66, 950: 0.82 };
  const out = {};
  for (const s of STEPS) out[s] = trip(s < 500 ? mix(b, WHITE, w[s]) : s === 500 ? b : mix(b, d, k[s]));
  return out;
}

/**
 * Neutral ("ink") scale, tinted by `deep` instead of grey. 500 stays ≥ 4.5:1 on
 * white (secondary text), 400 ≥ 3:1 (hints).
 */
function inkScale(deep) {
  const d = hex(deep);
  const w = { 50: 0.965, 100: 0.93, 200: 0.86, 300: 0.74, 400: 0.45, 500: 0.3, 600: 0.21, 700: 0.16, 800: 0.09, 900: 0.04, 950: 0 };
  const out = {};
  for (const s of STEPS) out[s] = trip(mix(d, WHITE, w[s]));
  return out;
}

/** The "night" surfaces (sidebar, dark glass): deep tones, never black. */
function nightScale(deep) {
  const d = hex(deep);
  return {
    600: trip(mix(d, WHITE, 0.22)),
    700: trip(mix(d, WHITE, 0.12)),
    800: trip(mix(d, WHITE, 0.05)),
    900: trip(d),
    950: trip(mix(d, WHITE, 0.0)), // never darker than `deep`: no black
  };
}

/** Every CSS variable a design sets. */
export function themeVars(theme) {
  const t = typeof theme === "string" ? themeById(theme) : theme;
  const vars = {};
  const b = brandScale(t.brand, t.deep);
  const i = inkScale(t.deep);
  const n = nightScale(t.deep);
  for (const s of STEPS) {
    vars[`--brand-${s}`] = b[s];
    vars[`--ink-${s}`] = i[s];
  }
  for (const [s, v] of Object.entries(n)) vars[`--night-${s}`] = v;
  t.fire.forEach((c, k) => (vars[`--fire-${k + 1}`] = trip(hex(c))));
  vars["--canvas-rgb"] = trip(hex(t.canvas));
  vars["--canvas"] = t.canvas;
  vars["--deep"] = trip(hex(t.deep));
  return vars;
}

/** Apply a design to an element (defaults to <html>). */
export function applyTheme(id, el = typeof document !== "undefined" ? document.documentElement : null) {
  if (!el) return;
  const t = themeById(id);
  for (const [k, v] of Object.entries(themeVars(t))) el.style.setProperty(k, v);
  if (el === document.documentElement) {
    el.dataset.theme = t.id;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t.fire[1]);
  }
}

/** Inline style object for previewing a design inside one element. */
export const themeStyle = (id) => themeVars(themeById(id));

// ── Boot ───────────────────────────────────────────────────────────────────
const CACHE = "botlify.theme";

/**
 * Called once before React renders: paint the cached design immediately, then
 * ask the server which design is live (and remember it). `?theme=` previews.
 */
export function bootTheme(apiBase) {
  let preview = null;
  try {
    preview = new URLSearchParams(window.location.search).get("theme");
  } catch {
    /* ignore */
  }
  if (preview && THEMES.some((t) => t.id === preview)) {
    applyTheme(preview);
    try {
      sessionStorage.setItem("botlify.themePreview", preview);
    } catch {
      /* ignore */
    }
    return;
  }
  let sessionPreview = null;
  try {
    sessionPreview = sessionStorage.getItem("botlify.themePreview");
  } catch {
    /* ignore */
  }
  if (sessionPreview && THEMES.some((t) => t.id === sessionPreview)) {
    applyTheme(sessionPreview);
    return;
  }
  let cached = DEFAULT_THEME;
  try {
    cached = localStorage.getItem(CACHE) || DEFAULT_THEME;
  } catch {
    /* ignore */
  }
  applyTheme(cached);
  fetch(`${apiBase}/public/theme`)
    .then((r) => r.json())
    .then((d) => {
      if (d?.theme && d.theme !== cached) {
        applyTheme(d.theme);
        try {
          localStorage.setItem(CACHE, d.theme);
        } catch {
          /* ignore */
        }
      }
    })
    .catch(() => {});
}

/** After an admin picks a design: apply + cache it locally right away. */
export function rememberTheme(id) {
  applyTheme(id);
  try {
    localStorage.setItem(CACHE, id);
    sessionStorage.removeItem("botlify.themePreview");
  } catch {
    /* ignore */
  }
}
