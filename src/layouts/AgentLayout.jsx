/**
 * AgentLayout — the agent program's own shell, deliberately unlike the hotel
 * dashboard: no hotel nav, no plan gate, a cream canvas with a dark-outlined
 * top bar, pill tabs and (on phones) a bottom tab bar. Loads the agent's data
 * once and hands it to every page through the Outlet context.
 * Logged in but not an agent yet → the join form (they can join with this account).
 */
import { NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";
import { BadgeDollarSign, Building2, LayoutGrid, LifeBuoy, LogOut, UserRound } from "lucide-react";
import Logo from "@/components/Logo";
import { useAuthStore } from "@/store/authStore";
import { useAgent } from "@/pages/agents/agentShared";

const TABS = [
  { to: "/agent", label: "Overview", Icon: LayoutGrid, end: true },
  { to: "/agent/hotels", label: "Hotels", Icon: Building2 },
  { to: "/agent/earnings", label: "Earnings", Icon: BadgeDollarSign },
  { to: "/agent/profile", label: "Profile", Icon: UserRound },
  { to: "/agent/help", label: "Help", Icon: LifeBuoy },
];

export default function AgentLayout() {
  const agent = useAgent();
  const { user, logout, activeWorkspace } = useAuthStore();
  const navigate = useNavigate();

  if (agent.notAgent) return <Navigate to="/agents/join" replace />;

  const signOut = () => {
    logout();
    navigate("/agents/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-cream pb-24 font-sans text-ink-950 sm:pb-10">
      <header className="sticky top-0 z-40 border-b border-ink-950 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <NavLink to="/agent" aria-label="Agent overview" className="flex items-center gap-2.5">
            <Logo size="sm" />
            <span className="rounded-full bg-ink-950 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">Agent</span>
          </NavLink>
          <nav aria-label="Agent" className="ml-6 hidden items-center gap-1 sm:flex">
            {TABS.map((t) => (
              <NavLink
                key={t.to}
                to={t.to}
                end={t.end}
                className={({ isActive }) =>
                  `inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors ${
                    isActive ? "bg-brand-500 text-onbrand" : "text-ink-700 hover:bg-peach hover:text-ink-950"
                  }`
                }
              >
                <t.Icon className="h-4 w-4" /> {t.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {activeWorkspace && (
              <NavLink to="/dashboard" className="hidden h-10 items-center rounded-full border border-ink-950 px-4 text-[13px] font-semibold hover:bg-ink-950 hover:text-white md:inline-flex">
                Hotel dashboard
              </NavLink>
            )}
            <span className="hidden max-w-[160px] truncate text-[13px] text-ink-600 lg:block">{user?.name}</span>
            <button type="button" onClick={signOut} className="grid h-10 w-10 place-items-center rounded-full border border-ink-950 transition-colors hover:bg-ink-950 hover:text-white" aria-label="Log out">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        {agent.loading ? (
          <div className="space-y-4" aria-busy="true">
            <div className="h-44 animate-pulse rounded-[22px] bg-peach" />
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-28 animate-pulse rounded-[20px] bg-peach" />
              ))}
            </div>
          </div>
        ) : agent.error ? (
          <div className="rounded-[20px] border border-ink-950 bg-white p-8 text-center">
            <p className="font-semibold">{agent.error}</p>
            <button type="button" onClick={agent.reload} className="mt-4 h-11 rounded-full bg-brand-500 px-5 font-semibold text-onbrand">
              Try again
            </button>
          </div>
        ) : (
          <Outlet context={agent} />
        )}
      </main>

      {/* Phone tab bar */}
      <nav aria-label="Agent" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-ink-950 bg-white pb-[env(safe-area-inset-bottom)] sm:hidden">
        {TABS.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={({ isActive }) => `flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold ${isActive ? "text-brand-600" : "text-ink-500"}`}
          >
            <t.Icon className="h-5 w-5" /> {t.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
