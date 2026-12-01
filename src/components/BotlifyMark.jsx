/**
 * BotlifyMark — the Botlify app-icon mark: a bold lowercase "b" whose bowl
 * holds a hotel KEYHOLE (hospitality, the guest's room), crowned by a
 * four-point AI SPARK, on a fiery orange tile with a soft top-left light and a
 * fine inner rim. Built on a 48px grid; legible from 16px to hero size.
 * Colours are fixed brand orange (the logo doesn't change with dark mode).
 *
 * Props:
 *   size      px (width = height), default 36
 *   mono      no tile: the "b" + keyhole + spark in currentColor
 *   className extra classes on the <svg>
 *   tile      ignored (kept for old call sites)
 */
import { useId } from "react";

export default function BotlifyMark({ size = 36, className = "", mono = false }) {
  const uid = useId().replace(/:/g, "");
  const fire = `blf-g-${uid}`;
  const light = `blf-h-${uid}`;
  const key = `blf-k-${uid}`;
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
        <linearGradient id={fire} x1="3" y1="1" x2="45" y2="47" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFB547" />
          <stop offset="0.48" stopColor="#FF5A1F" />
          <stop offset="1" stopColor="#C4260A" />
        </linearGradient>
        <radialGradient id={light} cx="0.25" cy="0.12" r="0.9">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <mask id={key}>
          <rect width="48" height="48" fill="#FFFFFF" />
          <circle cx="27.2" cy="26.4" r="3.9" fill="#000000" />
          <path d="M25.3 28.6h3.8l1.2 6.6h-6.2z" fill="#000000" />
        </mask>
      </defs>
      {!mono && (
        <>
          <rect width="48" height="48" rx="13" fill={`url(#${fire})`} />
          <rect width="48" height="48" rx="13" fill={`url(#${light})`} />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="12.25" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
        </>
      )}
      <g mask={`url(#${key})`} fill={fg}>
        <rect x="10.5" y="7" width="8" height="33.5" rx="4" />
        <rect x="14.5" y="16.6" width="12.7" height="23.9" />
        <circle cx="27.2" cy="28.55" r="11.95" />
      </g>
      <path d="M38.6 5.6l1.35 3.25 3.25 1.35-3.25 1.35-1.35 3.25-1.35-3.25-3.25-1.35 3.25-1.35z" fill={mono ? "currentColor" : "#FFF3D1"} />
    </svg>
  );
}
