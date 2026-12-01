/**
 * BotlifyMark — a fire-gradient tile holding a geometric lowercase "b" whose
 * bowl is a chat bubble (note the tail), crowned by a small flame for the AI.
 *
 * The tile is painted with the active design's three fire stops
 * (--fire-1 → --fire-2 → --fire-3, see src/theme/themes.js), plus a soft inner
 * glow, so the mark always burns in the brand colours of the chosen design.
 * Built on a 48px grid: crisp from a 16px favicon to the hero.
 *
 * Props:
 *   size      px (width = height), default 36
 *   mono      no tile: just the glyph in currentColor (for inline/badge use)
 *   className extra classes on the <svg>
 *   tile      ignored (kept for old call sites)
 */
import { useId } from "react";

export default function BotlifyMark({ size = 36, className = "", mono = false }) {
  const uid = useId().replace(/:/g, "");
  const fire = `blf-fire-${uid}`;
  const glow = `blf-glow-${uid}`;
  const flame = `blf-flame-${uid}`;
  const fg = mono ? "currentColor" : "#FFFFFF";
  const counter = mono ? "var(--blf-bg, #fff)" : `url(#${fire})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Botlify"
    >
      <defs>
        <linearGradient id={fire} x1="6" y1="2" x2="42" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "rgb(var(--fire-1))" }} />
          <stop offset="0.5" style={{ stopColor: "rgb(var(--fire-2))" }} />
          <stop offset="1" style={{ stopColor: "rgb(var(--fire-3))" }} />
        </linearGradient>
        <radialGradient id={glow} cx="0.3" cy="0.15" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={flame} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFF3C4" />
        </linearGradient>
      </defs>
      {!mono && (
        <>
          <rect width="48" height="48" rx="12" fill={`url(#${fire})`} />
          <rect width="48" height="48" rx="12" fill={`url(#${glow})`} />
        </>
      )}
      {/* the "b": stem + bubble bowl + tail */}
      <rect x="12.5" y="10" width="7" height="26.5" rx="3.5" fill={fg} />
      <circle cx="26" cy="27" r="10.5" fill={fg} />
      <path d="M32.6 34.9l4.6 4.3c.5.5.1 1.4-.6 1.3l-6.7-1.1Z" fill={fg} />
      <circle cx="26" cy="27" r="4.6" fill={counter} />
      {/* the flame */}
      <path
        d="M37 4.5c.4 2.3 2.9 3.6 2.9 6.6a3.9 3.9 0 0 1-7.8.1c0-1.6.8-2.6 1.6-3.4.1 1 .6 1.7 1.3 1.9-.4-2.1.4-3.9 2-5.2Z"
        fill={mono ? "currentColor" : `url(#${flame})`}
      />
    </svg>
  );
}
