/**
 * Design — choose the look of the whole of Botlify. Each card is a LIVE preview
 * (the design's CSS variables applied to that card only), with the real logo,
 * buttons, cards and sidebar. "Apply to Botlify" saves it on the server, so
 * every page for every visitor switches (homepage, sign-up, onboarding,
 * dashboard, admin). "Preview whole site" opens the homepage in that design
 * for you only (?theme=…).
 */
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BedDouble, Check, ExternalLink, Loader2, MessageSquare, Sparkles } from "lucide-react";
import BotlifyMark from "@/components/BotlifyMark";
import { THEMES, rememberTheme, themeStyle } from "@/theme/themes";

function Preview({ id }) {
  const t = THEMES.find((x) => x.id === id);
  return (
    <div style={{ ...themeStyle(id), background: "var(--canvas)" }} className="overflow-hidden rounded-2xl ring-1 ring-ink-900/10">
      {/* Marketing hero */}
      <div className="relative px-5 pb-5 pt-4">
        <div aria-hidden className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-sunset opacity-25 blur-2xl" />
        <div className="relative flex items-center gap-2">
          <BotlifyMark size={26} />
          <span className="font-geist text-[17px] font-semibold tracking-[-0.04em] text-ink-950">
            bot<span className="bg-sunset bg-clip-text text-transparent">lify</span>
          </span>
        </div>
        <h3 className="relative mt-4 font-display text-[22px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-950">
          Your guests, answered <span className="bg-sunset bg-clip-text text-transparent">instantly</span>
        </h3>
        <p className="relative mt-1.5 text-[12.5px] text-ink-500">The AI channel manager for hotels.</p>
        <div className="relative mt-3 flex gap-2">
          <span className="inline-flex items-center rounded-xl bg-sunset px-3 py-1.5 text-[12px] font-semibold text-white shadow-[0_8px_18px_-8px_rgb(var(--fire-2)/0.8)]">
            Start free trial
          </span>
          <span className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 text-[12px] font-semibold text-ink-900 ring-1 ring-ink-900/10">
            See pricing
          </span>
        </div>
      </div>
      {/* Dashboard */}
      <div className="flex border-t border-ink-900/[0.06]">
        <div className="flex w-14 flex-col items-center gap-2 bg-night-900 py-3">
          <BotlifyMark size={20} />
          {[MessageSquare, BedDouble, Sparkles].map((I, i) => (
            <span key={i} className={`grid h-7 w-7 place-items-center rounded-lg ${i === 0 ? "bg-brand-500 text-white" : "text-white/60"}`}>
              <I className="h-3.5 w-3.5" />
            </span>
          ))}
        </div>
        <div className="flex-1 space-y-2 p-3">
          <div className="rounded-xl bg-white p-2.5 ring-1 ring-ink-900/[0.06]">
            <div className="text-[10.5px] text-ink-500">Arrivals today</div>
            <div className="font-display text-[20px] font-semibold text-ink-950">12</div>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white p-2.5 ring-1 ring-ink-900/[0.06]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="flex-1 truncate text-[11px] text-ink-700">AI replied to Maya on Airbnb</span>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-600">Live</span>
          </div>
        </div>
      </div>
      {/* Palette strip */}
      <div className="flex h-2.5">
        {t.fire.map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
        <span className="flex-1" style={{ background: t.deep }} />
      </div>
    </div>
  );
}

export default function AdminDesign({ client }) {
  const [current, setCurrent] = useState(null);
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    client
      .get("/public/theme")
      .then(({ data }) => setCurrent(data.theme))
      .catch(() => setCurrent("ember"));
  }, [client]);

  const apply = async (id) => {
    setSaving(id);
    try {
      await client.put("/admin/theme", { theme: id });
      rememberTheme(id);
      setCurrent(id);
      toast.success(`${THEMES.find((t) => t.id === id).name} is now live across Botlify`);
    } catch {
      toast.error("Couldn't apply that design");
    } finally {
      setSaving(null);
    }
  };

  return (
    <div>
      <div className="mb-5">
        <h3 className="font-display text-lg font-semibold text-ink-950">Design</h3>
        <p className="text-[13px] text-ink-500">
          Pick the look of the whole of Botlify. Each card is a live preview. Applying a design changes the homepage, sign-up,
          onboarding, dashboard and admin for everyone within a minute.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {THEMES.map((t) => {
          const live = current === t.id;
          return (
            <div key={t.id} className={`card flex flex-col p-4 ${live ? "ring-2 ring-brand-500" : ""}`}>
              <Preview id={t.id} />
              <div className="mt-3 flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 font-semibold text-ink-950">
                    {t.name}
                    {live && (
                      <span className="badge-green inline-flex items-center gap-1">
                        <Check className="h-3 w-3" /> Live
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-ink-500">{t.tagline}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <a href={`/?theme=${t.id}`} target="_blank" rel="noreferrer" className="btn-secondary flex-1 !py-2 text-[13px]">
                  Preview site <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button className="btn-primary flex-1 !py-2 text-[13px]" disabled={live || !!saving} onClick={() => apply(t.id)}>
                  {saving === t.id ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {live ? "Applied" : "Apply to Botlify"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
