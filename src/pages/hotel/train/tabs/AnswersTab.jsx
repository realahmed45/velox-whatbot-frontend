/**
 * Tab 3 — All answers. The full list: search, filter by topic, edit, add or
 * delete questions. Owns its own filter state.
 */
import { useState } from "react";
import QuestionsTab from "../QuestionsTab";

export default function AnswersTab({ faqs, categories, addDraft, setAddDraft, onSave, onAdd, onDelete, onReset, onBack }) {
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const [unansweredOnly, setUnansweredOnly] = useState(false);
  return (
    <QuestionsTab
      faqs={faqs}
      categories={categories}
      topic={topic}
      setTopic={setTopic}
      query={query}
      setQuery={setQuery}
      unansweredOnly={unansweredOnly}
      setUnansweredOnly={setUnansweredOnly}
      addDraft={addDraft}
      setAddDraft={setAddDraft}
      onSave={onSave}
      onAdd={onAdd}
      onDelete={onDelete}
      onReset={async () => {
        await onReset();
        setTopic("all");
        setUnansweredOnly(false);
      }}
      onBack={onBack}
    />
  );
}
