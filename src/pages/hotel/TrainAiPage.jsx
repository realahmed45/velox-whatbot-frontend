/**
 * Train your AI — six simple tabs, each its own component (./train/tabs):
 *
 *   Start here       readiness + a 5-step checklist that jumps to each tab
 *   Quick questions  one question at a time, must-haves first
 *   All answers      the full list: search, edit, add, delete
 *   Contacts         who the AI points guests to
 *   AI rules         how the AI behaves in tricky moments
 *   Test             private sandbox chat
 *
 * Data + writes: ./train/useTraining.js (backend /api/training).
 *
 * Deep links: ?tab=overview|guided|answers|contacts|rules|test
 *   legacy: tab=questions → guided (answers with view=all), tab=behaviour → rules
 *   ?fill=1           jump to whatever must-have is missing (TrainingReminder)
 *   ?teach=<question> open "New question" pre-filled (from the Test tab)
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CircleAlert, CircleHelp, FlaskConical, ListChecks, Phone, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import useTraining from "./train/useTraining";
import LoadingState from "./train/LoadingState";
import OverviewTab from "./train/tabs/OverviewTab";
import GuidedTab from "./train/tabs/GuidedTab";
import AnswersTab from "./train/tabs/AnswersTab";
import ContactsTab from "./train/tabs/ContactsTab";
import RulesTab from "./train/tabs/RulesTab";
import TestTab from "./train/tabs/TestTab";
import { Segmented, btnSecondary, pageTitle, panel } from "./train/ui";

const TAB_IDS = ["overview", "guided", "answers", "contacts", "rules", "test"];

function tabFromParams(params) {
  const t = params.get("tab");
  if (TAB_IDS.includes(t)) return t;
  if (t === "questions") return params.get("view") === "all" ? "answers" : "guided";
  if (t === "behaviour") return "rules";
  return "overview";
}

const scrollMainTop = () =>
  setTimeout(() => document.getElementById("main-content")?.scrollTo?.({ top: 0, behavior: "smooth" }), 50);

export default function TrainAiPage() {
  const [params, setParams] = useSearchParams();
  const tab = tabFromParams(params);
  const t = useTraining();
  const { loading, loadError, readiness, categories } = t;

  const [addDraft, setAddDraft] = useState(null);
  const [guidedKey, setGuidedKey] = useState(0);
  // Tabs stay mounted (hidden) once opened, so unsaved edits survive switching.
  const [visited, setVisited] = useState(() => new Set([tab]));
  const handledLoad = useRef(false);

  const go = useCallback(
    (next) => {
      setParams(
        (p) => {
          const n = new URLSearchParams(p);
          n.set("tab", next);
          n.delete("view");
          n.delete("fill");
          n.delete("teach");
          return n;
        },
        { replace: true },
      );
      scrollMainTop();
    },
    [setParams],
  );

  useEffect(() => {
    setVisited((v) => (v.has(tab) ? v : new Set([...v, tab])));
  }, [tab]);

  const goToMissing = useCallback(() => {
    if (!readiness) return;
    if (readiness.missingAnswers.length) {
      setGuidedKey((k) => k + 1);
      go("guided");
    } else if (readiness.missingContacts.length) {
      go("contacts");
    }
  }, [readiness, go]);

  const openAdd = useCallback(
    (question = "") => {
      setAddDraft({ question, category: question ? "" : categories[0]?.key || "general" });
      go("answers");
    },
    [categories, go],
  );

  // After the first load: ?teach= opens a pre-filled question, ?fill=1 jumps
  // to what's missing.
  useEffect(() => {
    if (loading || loadError || handledLoad.current || !readiness) return;
    handledLoad.current = true;
    const teach = params.get("teach");
    if (teach) {
      setAddDraft({ question: teach, category: "" });
      go("answers");
      return;
    }
    if (params.get("fill") && !readiness.complete) goToMissing();
  }, [loading, loadError, readiness, params, go, goToMissing]);

  const addFaq = async (form) => {
    const ok = await t.addFaq(form);
    if (ok) setAddDraft(null);
    return ok;
  };

  const tabs = [
    { value: "overview", label: "Start here", icon: Sparkles },
    { value: "guided", label: "Quick questions", icon: CircleHelp, dot: readiness?.missingAnswers.length > 0 },
    { value: "answers", label: "All answers", icon: ListChecks },
    { value: "contacts", label: "Contacts", icon: Phone, dot: readiness?.missingContacts.length > 0 },
    { value: "rules", label: "AI rules", icon: ShieldCheck },
    { value: "test", label: "Test", icon: FlaskConical },
  ];

  const panelFor = (id, node) =>
    visited.has(id) ? (
      <div key={id} role="tabpanel" hidden={tab !== id}>
        {node}
      </div>
    ) : null;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 font-geist text-[#0A0A0A] sm:px-6 sm:pt-8 lg:px-8">
      <header className="mb-5">
        <h1 className={pageTitle}>
          Train your AI<span className="text-[#FF5A1F]">.</span>
        </h1>
        <p className="mt-1 max-w-xl text-[15px] text-neutral-500">Teach it about your hotel once. It answers guests on every booking site.</p>
      </header>

      <div className="mb-7">
        <Segmented id="train-tabs" items={tabs} value={tab} onChange={go} />
      </div>

      {loading ? (
        <LoadingState />
      ) : loadError ? (
        <div className={`${panel} p-10 text-center`}>
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-rose-50 text-rose-500">
            <CircleAlert className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <p className="mt-4 font-semibold text-[#0A0A0A]">{loadError}</p>
          <button onClick={t.load} className={`${btnSecondary} mt-4`}>
            <RotateCcw className="h-4 w-4" />
            Try again
          </button>
        </div>
      ) : (
        <>
          {panelFor("overview", <OverviewTab readiness={readiness} faqs={t.faqs} onGo={go} />)}
          {panelFor(
            "guided",
            <GuidedTab
              resetKey={guidedKey}
              faqs={t.faqs}
              categories={categories}
              onSave={t.saveFaq}
              onSeeAll={() => go("answers")}
              onAddQuestion={() => openAdd()}
            />,
          )}
          {panelFor(
            "answers",
            <AnswersTab
              faqs={t.faqs}
              categories={categories}
              addDraft={addDraft}
              setAddDraft={setAddDraft}
              onSave={t.saveFaq}
              onAdd={addFaq}
              onDelete={t.deleteFaq}
              onReset={async () => {
                if (await t.resetFaqs()) setGuidedKey((k) => k + 1);
              }}
              onBack={() => {
                setAddDraft(null);
                go("guided");
              }}
            />,
          )}
          {panelFor(
            "contacts",
            <ContactsTab contacts={t.contacts} roles={t.roles} onSave={t.saveContacts} missing={readiness?.missingContacts.length > 0} />,
          )}
          {panelFor("rules", <RulesTab playbook={t.playbook} onSave={t.savePlaybook} />)}
          {panelFor("test", <TestTab onTeach={(q) => openAdd(q)} />)}
        </>
      )}
    </div>
  );
}
