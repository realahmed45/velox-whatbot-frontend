/**
 * Tab 4 — Contacts. Who the AI points guests to (reception, manager…) and who
 * stays private.
 */
import ContactsSection from "../ContactsSection";

export default function ContactsTab({ contacts, roles, onSave, missing }) {
  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-4">
        <h3 className="flex items-center gap-2 text-[19px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
          People to contact
          {missing && <span aria-label="Needs attention" className="h-2 w-2 rounded-full bg-[#FF5A1F]" />}
        </h3>
        <p className="mt-0.5 text-[14px] text-neutral-500">Who your AI points guests to, and who stays private. Tap a role to fill it in.</p>
      </header>
      <ContactsSection contacts={contacts} roles={roles} onSave={onSave} />
    </div>
  );
}
