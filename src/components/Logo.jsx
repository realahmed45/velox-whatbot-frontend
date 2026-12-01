import BotlifyMark from "@/components/BotlifyMark";

/**
 * Botlify logo — the crest (antique concierge bell crowned with a flame, on a
 * fiery orange medallion) + the "Botlify" wordmark in an antique hotel serif.
 *
 * Props:
 *  - size: sm | md | lg | xl | 2xl
 *  - showWordmark (default true)
 *  - dark: white wordmark + lifted tile for dark surfaces
 */
export default function Logo({ size = "md", showWordmark = true, dark = false, className = "" }) {
  const sizes = {
    sm: { px: 26, text: "text-[1.2rem]", gap: "gap-2" },
    md: { px: 32, text: "text-[1.5rem]", gap: "gap-2.5" },
    lg: { px: 40, text: "text-[1.85rem]", gap: "gap-3" },
    xl: { px: 56, text: "text-[2.6rem]", gap: "gap-3.5" },
    "2xl": { px: 80, text: "text-[3.6rem]", gap: "gap-4" },
  };
  const s = sizes[size] || sizes.md;
  return (
    <div className={`inline-flex items-center ${s.gap} ${className}`}>
      <BotlifyMark size={s.px} className="shrink-0 drop-shadow-[0_6px_14px_rgba(255,90,31,0.35)]" />
      {showWordmark && (
        <span
          className={`font-crest font-semibold leading-none tracking-[-0.02em] ${s.text} ${
            dark ? "text-white" : "text-ink-950"
          }`}
        >
          Botlify
        </span>
      )}
    </div>
  );
}
