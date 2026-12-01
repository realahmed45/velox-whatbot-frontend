import BotlifyMark from "@/components/BotlifyMark";

/**
 * Botlify logo — the Folded Wing B mark + the "botlify." wordmark in the
 * heavy display face, ending in an orange dot.
 *
 * Props:
 *  - size: sm | md | lg | xl | 2xl
 *  - showWordmark (default true)
 *  - dark: white wordmark (for dark surfaces)
 *  - inverse: orange tile with a black B (for orange surfaces)
 */
export default function Logo({ size = "md", showWordmark = true, dark = false, inverse = false, className = "" }) {
  const sizes = {
    sm: { px: 28, text: "text-[1.3rem]", gap: "gap-2" },
    md: { px: 34, text: "text-[1.6rem]", gap: "gap-2.5" },
    lg: { px: 42, text: "text-[2rem]", gap: "gap-3" },
    xl: { px: 56, text: "text-[2.7rem]", gap: "gap-3.5" },
    "2xl": { px: 80, text: "text-[3.8rem]", gap: "gap-4" },
  };
  const s = sizes[size] || sizes.md;
  return (
    <div className={`inline-flex items-center ${s.gap} ${className}`}>
      <BotlifyMark size={s.px} inverse={inverse} className="shrink-0" />
      {showWordmark && (
        <span className={`font-display font-extrabold leading-none tracking-[-0.05em] ${s.text} ${dark ? "text-white" : "text-ink-950"}`}>
          botlify<span className={inverse ? "text-ink-950" : "text-brand-500"}>.</span>
        </span>
      )}
    </div>
  );
}
