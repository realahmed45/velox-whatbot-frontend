import { clsx } from "clsx";
import { GlowIcon, GridBackdrop } from "@/components/ui/Digital";

/**
 * Reusable empty-state card shown when a list has no items yet.
 * Every list page should use this instead of ad-hoc empty markup.
 *
 * Centred icon tile in a soft orange halo (static), Geist title, one
 * sentence, and the actions.
 */
export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  secondaryAction,
  className,
}) {
  return (
    <div
      className={clsx(
        "group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-ink-200 bg-white px-6 py-16 text-center",
        className,
      )}
    >
      <GridBackdrop dense aurora={false} className="[mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      {Icon && (
        <div className="relative mb-6 transition-transform duration-300 group-hover:-translate-y-1">
          <GlowIcon icon={Icon} size="lg" />
        </div>
      )}
      {title && (
        <h3 className="relative mb-1.5 font-geist text-[20px] font-semibold tracking-[-0.03em] text-ink-950">{title}</h3>
      )}
      {description && <p className="relative mb-6 max-w-md text-[14.5px] leading-relaxed text-ink-500">{description}</p>}
      <div className="relative flex flex-wrap items-center justify-center gap-3">
        {action}
        {secondaryAction}
      </div>
    </div>
  );
}
