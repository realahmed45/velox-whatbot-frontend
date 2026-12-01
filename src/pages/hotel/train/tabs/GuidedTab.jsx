/**
 * Tab 2 — Quick questions. One question at a time, must-haves first.
 */
import GuidedMode from "../GuidedMode";

export default function GuidedTab({ faqs, categories, onSave, onSeeAll, onAddQuestion, resetKey }) {
  return (
    <GuidedMode
      key={resetKey}
      faqs={faqs}
      categories={categories}
      onSave={(faq, form) => onSave(faq, form, { quiet: true })}
      onSeeAll={onSeeAll}
      onAddQuestion={onAddQuestion}
    />
  );
}
