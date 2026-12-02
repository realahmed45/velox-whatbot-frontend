/**
 * Admin → Agent help: questions and problems agents send from /agent/help.
 * Reply (emails the agent; shows in their dashboard), close or reopen.
 *   GET  /admin/agent-queries?status=
 *   POST /admin/agent-queries/:id/reply   { message }
 *   POST /admin/agent-queries/:id/status  { status: "open"|"closed" }
 */
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Loader2, RefreshCw, Send } from "lucide-react";

const FILTERS = [
  ["open", "Waiting for us"],
  ["answered", "Answered"],
  ["closed", "Closed"],
  ["", "All"],
];
const CAT = { question: "Question", problem: "Problem", hotel: "Hotel", payout: "Payout", other: "Other" };
const when = (d) => (d ? new Date(d).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");

function Thread({ q, client, onChange }) {
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const agent = q.consultantId || {};

  const send = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setBusy(true);
    try {
      await client.post(`/admin/agent-queries/${q._id}/reply`, { message: reply });
      setReply("");
      toast.success("Reply sent (and emailed to the agent)");
      onChange();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Couldn't send");
    } finally {
      setBusy(false);
    }
  };

  const setStatus = async (status) => {
    try {
      await client.post(`/admin/agent-queries/${q._id}/status`, { status });
      onChange();
    } catch {
      toast.error("Couldn't update");
    }
  };

  return (
    <li className="card p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-ink-900">{q.subject}</p>
          <p className="text-xs text-ink-500">
            {agent.fullName || "Agent"} · {agent.code} · {q.userId?.email} · {[agent.city, agent.country].filter(Boolean).join(", ")}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="badge-gray">{CAT[q.category] || q.category}</span>
          {q.status === "closed" ? (
            <button type="button" onClick={() => setStatus("open")} className="btn-secondary min-h-[32px] px-2.5 text-xs">
              Reopen
            </button>
          ) : (
            <button type="button" onClick={() => setStatus("closed")} className="btn-secondary min-h-[32px] px-2.5 text-xs">
              Close
            </button>
          )}
        </div>
      </div>
      <ol className="mt-3 space-y-2">
        {q.messages.map((m, i) => (
          <li key={i} className={`rounded-xl px-3 py-2 text-sm ${m.from === "admin" ? "ml-8 bg-brand-50 text-ink-900" : "mr-8 bg-ink-100/70 text-ink-900"}`}>
            <p className="whitespace-pre-wrap break-words">{m.body}</p>
            <p className="mt-1 text-[11px] text-ink-500">
              {m.from === "admin" ? `Botlify (${m.by || "team"})` : agent.fullName || "Agent"} · {when(m.at)}
            </p>
          </li>
        ))}
      </ol>
      {q.status !== "closed" && (
        <form onSubmit={send} className="mt-3 flex gap-2">
          <textarea
            className="input min-h-[44px] flex-1 py-2"
            rows={2}
            placeholder="Reply to the agent…"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            maxLength={5000}
          />
          <button type="submit" disabled={busy || !reply.trim()} className="btn-primary min-h-[44px] shrink-0 px-3" aria-label="Send reply">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </form>
      )}
    </li>
  );
}

export default function AdminAgentQueries({ client }) {
  const [filter, setFilter] = useState("open");
  const [d, setD] = useState(null);

  const load = useCallback(async () => {
    try {
      const { data } = await client.get("/admin/agent-queries", { params: filter ? { status: filter } : {} });
      setD(data);
    } catch (e) {
      toast.error(e?.response?.data?.message || "Couldn't load agent requests");
      setD({ queries: [], counts: {} });
    }
  }, [client, filter]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map(([v, l]) => (
          <button
            key={v || "all"}
            type="button"
            onClick={() => setFilter(v)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${filter === v ? "bg-ink-950 text-white" : "bg-white text-ink-700 ring-1 ring-ink-950/30 hover:bg-peach"}`}
          >
            {l}
            {v && d?.counts?.[v] ? ` (${d.counts[v]})` : ""}
          </button>
        ))}
        <button type="button" onClick={load} className="btn-secondary ml-auto min-h-[36px] px-3" aria-label="Refresh">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>
      {!d ? (
        <Loader2 className="h-5 w-5 animate-spin text-ink-400" />
      ) : !d.queries.length ? (
        <p className="card p-8 text-center text-sm text-ink-500">Nothing here.</p>
      ) : (
        <ul className="space-y-3">
          {d.queries.map((q) => (
            <Thread key={q._id} q={q} client={client} onChange={load} />
          ))}
        </ul>
      )}
    </div>
  );
}
