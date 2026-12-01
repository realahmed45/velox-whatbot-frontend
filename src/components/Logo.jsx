import BotlifyMark from "@/components/BotlifyMark";

/**
 * Botlify logo — the fire-gradient "b"-bubble mark (colours follow the active
 * design) + a Geist wordmark whose "ify" burns in the same fire gradient.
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
      <BotlifyMark size={s.px} className="shrink-0 drop-shadow-[0_6px_14px_rgb(var(--fire-2)/0.45)]" />
      {showWordmark && (
        <span
          className={`font-geist font-semibold leading-none tracking-[-0.04em] ${s.text} ${
            dark ? "text-white" : "text-ink-950"
          }`}
        >
          bot<span className="bg-sunset bg-clip-text text-transparent">lify</span>
        </span>
      )}
    </div>
  );
}
