/**
 * /agent/help — agents contact the Botlify team: a question, a problem, a
 * payout query or a hotel they need help with. The team answers in /admin →
 * Agent help; replies show here (and arrive by email).
 *   GET  /consultants/me/queries
 *   POST /consultants/me/queries            { category, subject, message }
 *   POST /consultants/me/queries/:id/reply  { message }
 */
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ChevronDown, Loader2, MessageCircle, Send } from "lucide-react";
import api from "@/services/api";

const INPUT =
  "block w-full rounded-xl border border-ink-950/80 bg-white px-4 text-[15px] text-ink-950 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";
const LABEL = "mb-1.5 block text-[13px] font-semibold text-ink-800";
const CARD = "rounded-[20px] border border-ink-950 bg-white";

const CATEGORIES = [
  ["question", "A question"],
  ["problem", "Something isn't working"],
  ["hotel", "Help with a hotel"],
  ["payout", "Payouts / earnings"],
  ["other", "Something else"],
];
const CAT = Object.fromEntries(CATEGORIES);
const STATUS = {
  open: ["Waiting for Botlify", "bg-amber-100 text-amber-800"],
  answered: ["Answered", "bg-emerald-100 text-emerald-800"],
  closed: ["Closed", "bg-ink-100 text-ink-600"],
};
const when = (d) => (d ? new Date(d).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");

function Thread({ q, onReplied }) {
  const [open, setOpen] = useState(q.lastFrom === "admin" && q.status === "answered");
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [label, cls] = STATUS[q.status] || STATUS.open;

  const send = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setBusy(true);
    try {
      const { data } = await api.post(`/consultants/me/queries/${q._id}/reply`, { message: reply });
      setReply("");
      onReplied(data.query);
      toast.success("Sent");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Couldn't send.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <li className={`${CARD} overflow-hidden`}>
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-3 p-4 text-left sm:p-5" aria-expanded={open}>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{q.subject}</p>
          <p className="mt-0.5 text-[12.5px] text-ink-500">
            {CAT[q.category] || "Question"} · {when(q.lastMessageAt)}
          </p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ${cls}`}>{label}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="border-t border-ink-950/15 bg-cream/60 p-4 sm:p-5">
          <ol className="space-y-3">
            {q.messages.map((m, i) => (
              <li key={i} className={`flex ${m.from === "agent" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[14px] ${m.from === "agent" ? "bg-ink-950 text-white" : "border border-ink-950 bg-white text-ink-900"}`}>
                  <p className="whitespace-pre-wrap break-words">{m.body}</p>
                  <p className={`mt-1 text-[11px] ${m.from === "agent" ? "text-white/60" : "text-ink-500"}`}>
                    {m.from === "agent" ? "You" : "Botlify team"} · {when(m.at)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <form onSubmit={send} className="mt-4 flex gap-2">
            <label htmlFor={`reply-${q._id}`} className="sr-only">
              Reply
            </label>
            <input id={`reply-${q._id}`} className={`${INPUT} h-11`} placeholder="Write a reply…" value={reply} onChange={(e) => setReply(e.target.value)} maxLength={5000} />
            <button type="submit" disabled={busy || !reply.trim()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-500 text-onbrand disabled:opacity-50" aria-label="Send reply">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
        </div>
      )}
    </li>
  );
}

export default function AgentHelpPage() {
  const [list, setList] = useState(null);
  const [f, setF] = useState({ category: "question", subject: "", message: "" });
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get("/consultants/me/queries");
      setList(data.queries || []);
    } catch {
      setList([]);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await api.post("/consultants/me/queries", f);
      setList((l) => [data.query, ...(l || [])]);
      setF({ category: "question", subject: "", message: "" });
      toast.success("Sent. The Botlify team will reply here and by email.");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Couldn't send.");
    } finally {
      setBusy(false);
    }
  };

  const replace = (q) => setList((l) => l.map((x) => (x._id === q._id ? q : x)));

  return (
    <div>
      <div className="mb-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-600">Help</p>
        <h1 className="mt-2 font-display text-[32px] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-[44px]">Ask the Botlify team</h1>
        <p className="mt-2 max-w-xl text-[15px] text-ink-600">A question, a problem, or a hotel you need help with? Send it here. We usually reply within a working day.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <form onSubmit={submit} className={`${CARD} h-fit space-y-4 p-5 sm:p-6`}>
          <div>
            <label htmlFor="q-cat" className={LABEL}>
              What is it about?
            </label>
            <select id="q-cat" className={`${INPUT} h-12`} value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>
              {CATEGORIES.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="q-subject" className={LABEL}>
              Subject
            </label>
            <input id="q-subject" className={`${INPUT} h-12`} value={f.subject} maxLength={200} onChange={(e) => setF({ ...f, subject: e.target.value })} placeholder="In a few words" required />
          </div>
          <div>
            <label htmlFor="q-msg" className={LABEL}>
              Message
            </label>
            <textarea id="q-msg" className={`${INPUT} min-h-[140px] py-3`} value={f.message} maxLength={5000} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="Tell us what's going on. Include the hotel's name if it's about a hotel." required />
          </div>
          <button type="submit" disabled={busy || f.subject.trim().length < 3 || f.message.trim().length < 5} className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-500 px-6 text-[15px] font-semibold text-onbrand transition-transform hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send to Botlify
          </button>
        </form>

        <section>
          <h2 className="mb-3 font-display text-[20px] font-extrabold tracking-[-0.03em]">Your requests</h2>
          {list === null ? (
            <div className="h-24 animate-pulse rounded-[20px] bg-peach" />
          ) : !list.length ? (
            <div className={`${CARD} flex items-center gap-3 p-5 text-[14px] text-ink-600`}>
              <MessageCircle className="h-5 w-5 text-brand-600" /> Nothing yet. Your questions and our answers will show here.
            </div>
          ) : (
            <ul className="space-y-3">
              {list.map((q) => (
                <Thread key={q._id} q={q} onReplied={replace} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
