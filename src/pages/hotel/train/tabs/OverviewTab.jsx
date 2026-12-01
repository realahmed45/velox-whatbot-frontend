/**
 * Tab 1 — Start here. How ready the AI is, and the next thing to do, as a
 * short checklist. Every row jumps to the tab that fixes it.
 */
import { ArrowRight, Check, CircleHelp, FlaskConical, ListChecks, Phone, ShieldCheck } from "lucide-react";
import ReadinessCard from "../ReadinessCard";
import { panel } from "../ui";

function Step({ done, Icon, title, body, action, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${panel} group flex w-full items-center gap-4 p-4 text-left transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-18px_rgb(var(--ink-950)/0.35)] sm:p-5`}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${done ? "bg-emerald-500 text-white" : "bg-brand-500/10 text-brand-600"}`}
      >
        {done ? <Check className="h-5 w-5" strokeWidth={2.5} /> : <Icon className="h-5 w-5" strokeWidth={1.9} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold text-ink-950">{title}</span>
        <span className="mt-0.5 block text-[13px] text-neutral-500">{body}</span>
      </span>
      <span className="hidden shrink-0 items-center gap-1 text-[13px] font-semibold text-ink-950 sm:inline-flex">
        {action}
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}

export default function OverviewTab({ readiness, faqs, onGo }) {
  const answersLeft = readiness?.missingAnswers.length || 0;
  const contactsLeft = readiness?.missingContacts.length || 0;
  const answered = readiness?.answered || 0;
  const total = readiness?.total || faqs.length;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <ReadinessCard readiness={readiness} onFill={() => onGo(answersLeft ? "guided" : "contacts")} />

      <div className="space-y-3">
        <Step
          done={!answersLeft}
          Icon={CircleHelp}
          title="Answer the must-have questions"
          body={answersLeft ? `${answersLeft} left. One at a time, in your own words.` : "All must-haves answered."}
          action={answersLeft ? "Start" : "Review"}
          onClick={() => onGo("guided")}
        />
        <Step
          done={!contactsLeft}
          Icon={Phone}
          title="Add the people to contact"
          body={contactsLeft ? `${contactsLeft} contact${contactsLeft === 1 ? "" : "s"} missing, e.g. reception.` : "Contacts are in."}
          action="Open"
          onClick={() => onGo("contacts")}
        />
        <Step
          done={false}
          Icon={ShieldCheck}
          title="Set your AI's rules"
          body="What it should never promise, when to hand over to you."
          action="Open"
          onClick={() => onGo("rules")}
        />
        <Step
          done={false}
          Icon={ListChecks}
          title="Check all answers"
          body={`${answered} of ${total} questions answered. Edit, search or add your own.`}
          action="Open"
          onClick={() => onGo("answers")}
        />
        <Step
          done={false}
          Icon={FlaskConical}
          title="Test your AI"
          body="Write like a guest and see the reply. Nothing is sent to anyone."
          action="Test"
          onClick={() => onGo("test")}
        />
      </div>
    </div>
  );
}
