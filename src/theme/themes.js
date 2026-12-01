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
  brand: {
    50: "255 244 237",
    100: "255 230 213",
    200: "255 201 168",
    300: "255 165 113",
    400: "255 125 62",
    500: "255 90 31", // #FF5A1F — the logo orange
    600: "196 64 18", // #C44012 — orange text on white (AA)
    700: "160 51 14",
    800: "128 42 13",
    900: "102 36 13",
    950: "58 17 5",
  },
  ink: {
    50: "250 250 249",
    100: "245 245 244",
    200: "231 229 228",
    300: "214 211 209",
    400: "168 162 158",
    500: "112 106 101", // secondary text, 5.3:1 on white
    600: "87 83 78",
    700: "68 64 60",
    800: "41 37 36",
    900: "28 25 23",
    950: "10 10 10", // #0A0A0A near-black
  },
  night: { 600: "58 56 54", 700: "38 36 35", 800: "23 22 21", 900: "15 15 15", 950: "10 10 10" },
  fire: ["255 160 64", "255 90 31", "232 67 15"],
  white: "255 255 255",
  canvas: "#FFFFFF",
  canvasRgb: "255 255 255",
  offwhite: "250 250 249",
};

// Dark mode: same classes, inverted neutrals. Orange stays orange.
const DARK = {
  ...LIGHT,
  brand: { ...LIGHT.brand, 600: "255 125 62", 50: "52 22 10", 100: "70 30 14" },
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
  white: "20 20 19",
  canvas: "#0E0E0D",
  canvasRgb: "14 14 13",
  offwhite: "18 18 17",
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
