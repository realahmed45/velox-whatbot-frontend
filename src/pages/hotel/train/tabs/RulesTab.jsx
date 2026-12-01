/**
 * Tab 5 — AI rules. How the AI behaves in tricky moments.
 */
import RulesSection from "../RulesSection";

export default function RulesTab({ playbook, onSave }) {
  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-4">
        <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">How your AI behaves</h3>
        <p className="mt-0.5 text-[14px] text-neutral-500">Rules for tricky moments, so your AI handles them the way you would.</p>
      </header>
      <RulesSection playbook={playbook} onSave={onSave} />
    </div>
  );
}
