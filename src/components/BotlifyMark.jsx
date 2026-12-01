/**
 * BotlifyMark — "Folded Wing B": a sharp, angular B whose right side folds
 * like wings at rest, brand orange on a near-black rounded tile. Bold enough
 * to stay crisp at favicon size. Colours are fixed (the logo never changes
 * with dark mode).
 *
 * Props:
 *   size      px (width = height), default 36
 *   mono      no tile: the B alone in currentColor
 *   inverse   orange tile with a near-black B (for orange surfaces)
 *   className extra classes on the <svg>
 */
const B_PATH =
  "M28.3 24.2H56.7L80 35.8L68.3 55L85 67.5L71.7 90H28.3Z" +
  "M40.8 35.8V49.5H55L62.5 43.3L55 35.8Z" +
  "M40.8 60.8V77.5H62.5L70 68.3L61.7 60.8Z";

export default function BotlifyMark({ size = 36, className = "", mono = false, inverse = false }) {
  const tile = inverse ? "#F97316" : "#111111";
  const fg = mono ? "currentColor" : inverse ? "#111111" : "#F97316";
  return (
    <svg width={size} height={size} viewBox="0 0 113 113" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Botlify">
      {!mono && <rect width="113" height="113" rx="26" fill={tile} />}
      <path d={B_PATH} transform="translate(0 -0.6)" fill={fg} fillRule="evenodd" />
    </svg>
  );
}
