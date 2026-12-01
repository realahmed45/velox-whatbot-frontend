/** @type {import('tailwindcss').Config} */
// Colour = CSS variable holding an RGB triplet, so opacity modifiers work.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const scale = (name) =>
  Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((n) => [n, v(`${name}-${n}`)]));
const c = (name, a = 1) => `rgb(var(--${name}) / ${a})`;
// THE signature gradient: the design's three fire stops.
const linear = (deg) => `linear-gradient(${deg}, ${c('fire-1')} 0%, ${c('fire-2')} 50%, ${c('fire-3')} 100%)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      // Every brand / neutral colour reads a CSS variable set by the active
      // design (src/theme/themes.js). Change the design → the whole app follows.
      colors: {
        brand: scale("brand"),
        // Warm accent — amber/gold for highlights & premium (theme-independent)
        accent: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        // Fire gradient stops + legacy "sunset" names → the design's brand.
        fire: { 1: v("fire-1"), 2: v("fire-2"), 3: v("fire-3") },
        sunset: {
          gold: v("fire-1"),
          flame: v("brand-500"),
          coral: v("brand-400"),
          magenta: v("brand-600"),
          violet: v("brand-600"),
          indigo: v("brand-700"),
        },
        brand2: { DEFAULT: v("brand-500"), hover: v("brand-600"), tint: v("brand-50") },
        night: { 600: v("night-600"), 700: v("night-700"), 800: v("night-800"), 900: v("night-900"), 950: v("night-950") },
        // Neutrals are tinted by the design's deep colour; there is no black.
        ink: scale("ink"),
        neutral: scale("ink"),
        gray: scale("ink"),
        slate: scale("ink"),
        zinc: scale("ink"),
        stone: scale("ink"),
        black: v("ink-950"),
        // Surfaces: white in light mode, deep grey in the app's dark mode.
        white: v("white"),
        offwhite: v("offwhite"),
        canvas: v("canvas-rgb"),
        // Text on orange: always near-black (6.4:1), in light and dark mode.
        onbrand: "#0A0A0A",
      },
      // Half-step sizes used by the lean UI pass (w-4.5, h-4.5, translate-x-4.5).
      // Tailwind's default scale jumps 4 → 5, which is a visible 4px step on
      // small icons.
      spacing: {
        4.5: "1.125rem",
      },
      fontFamily: {
        // One modern grotesk everywhere (Geist), Inter as fallback.
        sans: ["Geist", "Inter", "system-ui", "sans-serif"],
        display: ["Geist", "Inter", "system-ui", "sans-serif"],
        // Old editorial-serif call sites now render in Geist (see index.css).
        serif: ["Geist", "Inter", "system-ui", "sans-serif"],
        mono: ["'Geist Mono'", "'JetBrains Mono'", "ui-monospace", "monospace"],
        geist: ["Geist", "Inter", "system-ui", "sans-serif"],
        // The wordmark only: an antique, hotel-crest serif.
        crest: ["Fraunces", "Georgia", "serif"],
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        glow: `0 0 0 1px ${c('brand-500', 0.12)}, 0 12px 40px -10px ${c('brand-500', 0.35)}`,
        "glow-lg":
          `0 0 0 1px ${c('brand-500', 0.18)}, 0 30px 80px -20px ${c('brand-500', 0.55)}`,
        "glow-pink":
          "0 0 0 1px rgba(245,158,11,0.18), 0 25px 70px -15px rgba(245,158,11,0.45)",
        card: `0 1px 2px ${c('ink-950', 0.04)}, 0 2px 8px ${c('ink-950', 0.04)}`,
        "card-lg":
          `0 4px 6px -1px ${c('ink-950', 0.05)}, 0 10px 20px -5px ${c('ink-950', 0.08)}`,
        hero: `0 25px 60px -15px ${c('brand-600', 0.45)}`,
        soft: `0 4px 24px -6px ${c('ink-950', 0.08)}`,
        ring: `0 0 0 4px ${c('brand-500', 0.12)}`,
        "neon-violet":
          `0 0 24px ${c('brand-500', 0.55)}, 0 0 64px ${c('brand-500', 0.35)}`,
        "neon-pink":
          "0 0 24px rgba(245,158,11,0.55), 0 0 64px rgba(245,158,11,0.35)",
        "inner-glow":
          "inset 0 1px 0 0 rgba(255,255,255,0.08), inset 0 -1px 0 0 rgba(0,0,0,0.25)",
        glass:
          `0 8px 32px 0 ${c('ink-950', 0.12)}, inset 0 1px 0 0 rgba(255,255,255,0.6)`,
        "glass-dark":
          "0 8px 32px 0 rgba(0,0,0,0.45), inset 0 1px 0 0 rgba(255,255,255,0.08)",
      },
      perspective: {
        1000: "1000px",
        1500: "1500px",
        2000: "2000px",
      },
      backgroundImage: {
        // THE signature gradient — Bali sunset. Use for primary actions, the
        // logo, and at most one hero word per screen.
        sunset: linear("115deg"),
        "sunset-soft":
          `linear-gradient(115deg, ${c('fire-1', 0.16)} 0%, ${c('fire-2', 0.13)} 55%, ${c('fire-3', 0.12)} 100%)`,
        "sunset-conic": `conic-gradient(from 0deg, ${c('fire-1')}, ${c('fire-2')}, ${c('fire-3')}, ${c('fire-2')}, ${c('fire-1')})`,
        // Kept for older call sites — now resolves to the sunset family.
        "brand-gradient":
          linear("115deg"),
        "brand-gradient-r":
          `linear-gradient(135deg, ${c('fire-3')} 0%, ${c('fire-2')} 50%, ${c('fire-1')} 100%)`,
        "brand-gradient-soft":
          `linear-gradient(135deg, ${c('brand-50')} 0%, ${c('canvas-rgb')} 100%)`,
        "premium-gradient": linear("135deg"),
        "dark-mesh":
          `radial-gradient(at 8% 0%, ${c('brand-500', 0.18)} 0px, transparent 50%), radial-gradient(at 92% 100%, rgba(245,158,11,0.16) 0px, transparent 50%), radial-gradient(at 50% 50%, ${c('brand-400', 0.1)} 0px, transparent 50%)`,
        "hero-mesh":
          `radial-gradient(ellipse at top left, ${c('brand-500', 0.18)}, transparent 60%), radial-gradient(ellipse at bottom right, rgba(245,158,11,0.15), transparent 60%), radial-gradient(ellipse at center, ${c('brand-400', 0.08)}, transparent 70%)`,
        aurora:
          "conic-gradient(from 230.29deg at 51.63% 52.16%, rgba(36,0,255,0.18) 0deg, rgba(0,135,255,0.18) 67.5deg, rgba(108,39,157,0.18) 198.75deg, rgba(24,38,163,0.18) 251.25deg, rgba(54,103,196,0.18) 301.88deg, rgba(105,30,255,0.18) 360deg)",
        "grid-light":
          `linear-gradient(${c('ink-950', 0.05)} 1px, transparent 1px), linear-gradient(90deg, ${c('ink-950', 0.05)} 1px, transparent 1px)`,
        "grid-dark":
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
        shine:
          "linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.45) 50%, transparent 65%)",
        noise:
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' /></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.035'/></svg>\")",
      },
      backgroundSize: {
        "grid-32": "32px 32px",
        "grid-48": "48px 48px",
        "shine-200": "200% 100%",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        float: "float 4s ease-in-out infinite",
        "float-slow": "float 7s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
        blob: "blob 18s ease-in-out infinite",
        orbit: "orbit 24s linear infinite",
        "spin-slow": "spin 16s linear infinite",
        tilt: "tilt 12s ease-in-out infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        aurora: "aurora 14s ease infinite",
        shine: "shine 3.5s linear infinite",
        "drift-a": "driftA 22s ease-in-out infinite",
        "drift-b": "driftB 28s ease-in-out infinite",
        "drift-c": "driftC 34s ease-in-out infinite",
        "border-spin": "spin 6s linear infinite",
        "pop-in": "popIn 0.45s cubic-bezier(0.34,1.56,0.64,1) both",
        "rise-in": "riseIn 0.8s cubic-bezier(0.16,1,0.3,1) both",
        "ping-soft": "pingSoft 2.4s cubic-bezier(0,0,0.2,1) infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        gradientShift: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.1)" },
          "66%": { transform: "translate(-20px,30px) scale(0.95)" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(40px) rotate(0deg)" },
          "100%": {
            transform: "rotate(360deg) translateX(40px) rotate(-360deg)",
          },
        },
        tilt: {
          "0%,100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" },
        },
        glowPulse: {
          "0%,100%": { opacity: 0.6, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.04)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        aurora: {
          "0%,100%": { backgroundPosition: "0% 50%, 0% 50%" },
          "50%": { backgroundPosition: "100% 50%, 100% 50%" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        driftA: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(8%,6%,0) scale(1.15)" },
        },
        driftB: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1.05)" },
          "50%": { transform: "translate3d(-10%,-4%,0) scale(0.9)" },
        },
        driftC: {
          "0%,100%": { transform: "translate3d(0,0,0) rotate(0deg)" },
          "50%": { transform: "translate3d(4%,-8%,0) rotate(25deg)" },
        },
        popIn: {
          "0%": { opacity: 0, transform: "scale(0.9) translateY(6px)" },
          "100%": { opacity: 1, transform: "scale(1) translateY(0)" },
        },
        riseIn: {
          "0%": { opacity: 0, transform: "translateY(24px)", filter: "blur(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
        },
        pingSoft: {
          "0%": { transform: "scale(1)", opacity: 0.55 },
          "80%,100%": { transform: "scale(2.2)", opacity: 0 },
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".perspective-1000": { perspective: "1000px" },
        ".perspective-1500": { perspective: "1500px" },
        ".perspective-2000": { perspective: "2000px" },
        ".preserve-3d": { transformStyle: "preserve-3d" },
        ".backface-hidden": { backfaceVisibility: "hidden" },
        ".rotate-y-6": { transform: "rotateY(6deg)" },
        ".rotate-y-12": { transform: "rotateY(12deg)" },
        ".rotate-x-6": { transform: "rotateX(6deg)" },
        ".rotate-x-12": { transform: "rotateX(12deg)" },
        ".rotate-x-n6": { transform: "rotateX(-6deg)" },
        ".translate-z-20": { transform: "translateZ(20px)" },
        ".text-balance": { textWrap: "balance" },
      });
    },
  ],
};
