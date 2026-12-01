/**
 * Botlify brand tokens — ORANGE, WHITE, BLACK (white-first, black sparingly).
 *
 * Every colour in the app is a CSS variable holding an RGB triplet
 * ("255 90 31"); Tailwind's brand / ink / neutral / night / sunset / black /
 * white colours read them (tailwind.config.js), so opacity modifiers work.
 *
 *  - brand  : the logo orange #FF5A1F and its 50–950 scale. brand-600 (#C44012)
 *             is the "still orange" step that passes WCAG AA as text on white
 *             (5.1:1) — use it for orange text. Orange buttons carry
 *             near-black text (6.4:1), never white (3.1:1).
 *  - ink    : warm greys ending in near-black #0A0A0A (main text, footer,
 *             one or two contrast bands).
 *  - white  : surfaces. In dark mode `white` and `ink` swap, so the same
 *             classes render a polished dark app.
 *
 * Marketing pages are always light. The app (DashboardLayout) can switch to
 * dark (user preference in localStorage) via setAppMode().
 */

const LIGHT = {
  // The landing-page design (Dec 2026): orange #F97316, ink #111111,
  // cream canvas #FFFCF7, peach sections #FFF3E8.
  brand: {
    50: "255 247 237",
    100: "255 237 213",
    200: "254 215 170",
    300: "253 186 116",
    400: "251 146 60",
    500: "249 115 22", // #F97316 — the brand orange
    600: "194 65 12", // #C2410C — orange text on light (AA 5.2:1)
    700: "154 52 18",
    800: "124 45 18",
    900: "100 38 16",
    950: "67 20 7",
  },
  ink: {
    50: "250 249 247",
    100: "244 242 238",
    200: "232 228 222",
    300: "212 207 200",
    400: "165 159 151",
    500: "107 101 94", // secondary text, 5.4:1 on cream
    600: "84 79 73",
    700: "64 60 56",
    800: "40 38 36",
    900: "28 27 26",
    950: "17 17 17", // #111111
  },
  night: { 600: "58 56 54", 700: "38 36 35", 800: "28 27 26", 900: "17 17 17", 950: "17 17 17" },
  fire: ["251 146 60", "249 115 22", "234 88 12"],
  white: "255 255 255",
  canvas: "#FFFCF7",
  canvasRgb: "255 252 247",
  offwhite: "255 243 232", // peach section
  peach: "255 232 214", // peach tag / tint
};

// Dark mode: same classes, inverted neutrals. Orange stays orange.
const DARK = {
  ...LIGHT,
  brand: { ...LIGHT.brand, 600: "251 146 60", 50: "52 26 10", 100: "70 34 14" },
  ink: {
    50: "23 23 22",
    100: "31 30 29",
    200: "46 44 42",
    300: "68 64 60",
    400: "120 113 108",
    500: "168 162 158",
    600: "199 195 191",
    700: "222 219 216",
    800: "236 234 232",
    900: "244 243 242",
    950: "250 250 249",
  },
  night: { 600: "68 64 60", 700: "46 44 42", 800: "31 30 29", 900: "23 23 22", 950: "15 15 15" },
  white: "24 23 22",
  canvas: "#111111",
  canvasRgb: "17 17 17",
  offwhite: "28 27 26",
  peach: "52 30 18",
};

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

export function tokenVars(mode = "light") {
  const t = mode === "dark" ? DARK : LIGHT;
  const v = {};
  for (const s of STEPS) {
    v[`--brand-${s}`] = t.brand[s];
    v[`--ink-${s}`] = t.ink[s];
  }
  for (const [s, x] of Object.entries(t.night)) v[`--night-${s}`] = x;
  t.fire.forEach((x, i) => (v[`--fire-${i + 1}`] = x));
  v["--white"] = t.white;
  v["--canvas"] = t.canvas;
  v["--canvas-rgb"] = t.canvasRgb;
  v["--offwhite"] = t.offwhite;
  v["--peach"] = t.peach;
  v["--deep"] = t.ink[950];
  return v;
}

function apply(mode) {
  const el = document.documentElement;
  for (const [k, x] of Object.entries(tokenVars(mode))) el.style.setProperty(k, x);
  el.dataset.mode = mode;
  el.style.colorScheme = mode;
}

const KEY = "botlify.appMode";

/** The app's saved preference ("light" | "dark"). */
export function getAppMode() {
  try {
    return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

/** Switch the app between light and dark and remember it. */
export function setAppMode(mode) {
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    /* ignore */
  }
  apply(mode);
}

/** Enter the app: apply the saved mode. Leave the app: back to light. */
export const enterApp = () => apply(getAppMode());
export const leaveApp = () => apply("light");

/** Before React renders: marketing is always light. */
export function bootTheme() {
  apply("light");
}
