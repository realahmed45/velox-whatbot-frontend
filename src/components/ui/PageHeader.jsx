import { SectionHeader } from "@/components/ui/Digital";

/**
 * Page header used across the dashboard — kicker + big tight title +
 * subtitle + actions, with the orange glow icon. `variant` is accepted for
 * old call sites (both render the same premium header now).
 *
 * Props: title, subtitle, eyebrow, icon, children (actions), className
 */
export default function PageHeader({ title, subtitle, eyebrow, icon, children, className }) {
  return (
    <SectionHeader kicker={eyebrow} title={title} subtitle={subtitle} icon={icon} className={className}>
      {children}
    </SectionHeader>
  );
}
