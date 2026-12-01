/**
 * BotlifyMark — the Botlify crest: an antique hotel concierge bell crowned
 * with a flame, on a fiery orange medallion with a fine engraved ring and two
 * small stars, like an old grand-hotel seal. The bell is hospitality, the
 * flame is the AI that never sleeps.
 *
 * Built on a 48px grid so it reads from a 16px favicon to the hero.
 * Colours are fixed brand orange (the logo never changes with dark mode).
 *
 * Props:
 *   size      px (width = height), default 36
 *   mono      no medallion: the bell + flame in currentColor (inline use)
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
        <linearGradient id={fire} x1="8" y1="2" x2="40" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFA040" />
          <stop offset="0.55" stopColor="#FF5A1F" />
          <stop offset="1" stopColor="#D9380C" />
        </linearGradient>
        <radialGradient id={glow} cx="0.32" cy="0.2" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.38" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={flame} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6D6" />
          <stop offset="1" stopColor="#FFD26B" />
        </linearGradient>
      </defs>
      {!mono && (
        <>
          <circle cx="24" cy="24" r="24" fill={`url(#${fire})`} />
          <circle cx="24" cy="24" r="24" fill={`url(#${glow})`} />
          {/* engraved ring + two stars: the antique seal */}
          <circle cx="24" cy="24" r="20.6" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.9" />
          <path d="M8.2 24l1 .4.4 1 .4-1 1-.4-1-.4-.4-1-.4 1Z" fill="#FFFFFF" fillOpacity="0.85" />
          <path d="M37 24l1 .4.4 1 .4-1 1-.4-1-.4-.4-1-.4 1Z" fill="#FFFFFF" fillOpacity="0.85" />
        </>
      )}
      {/* the flame (the AI), sitting where the bell's button is */}
      <path
        d="M24 4.6c1.5 2.5 4.4 4.3 4.4 7.9a4.4 4.4 0 0 1-8.8.1c0-2.2 1.1-3.5 2.3-4.5.1 1.4.8 2.3 1.7 2.6-.6-2.4-.1-4.3.4-6.1Z"
        fill={mono ? "currentColor" : `url(#${flame})`}
      />
      {!mono && <path d="M24 10.4c.7 1.1 1.9 1.9 1.9 3.5a1.9 1.9 0 0 1-3.8 0c0-1 .5-1.6 1-2 .1.6.4 1 .8 1.1-.2-1 0-1.9.1-2.6Z" fill="#FF7A2E" />}
      {/* the concierge bell: stem, dome, base */}
      <circle cx="24" cy="18.2" r="2.3" fill={fg} />
      <path d="M13.6 32.4C13.6 24.6 18.2 19.8 24 19.8s10.4 4.8 10.4 12.6Z" fill={fg} />
      <path d="M17.4 29.4c.2-2.6 1.6-4.8 3.6-5.9" stroke={mono ? "transparent" : "#FF5A1F"} strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="10.4" y="33.4" width="27.2" height="3.2" rx="1.6" fill={fg} />
      <rect x="15" y="36.6" width="18" height="1.8" rx="0.9" fill={fg} fillOpacity="0.7" />
    </svg>
  );
}
