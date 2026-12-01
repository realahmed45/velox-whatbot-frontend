/**
 * OnboardingLayout — full-screen, sidebar-less layout for first-time setup.
 *
 * Used by /onboarding/* routes. Shows only the Botlify logo, a workspace
 * indicator, and a logout link. The dashboard sidebar/header NEVER render
 * until the user has connected at least one channel.
 */
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { LogOut } from "lucide-react";
import Logo from "@/components/Logo";

export default function OnboardingLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-clip bg-cream text-ink-950">

      {/* Top bar — floating light-glass pill */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
        <div className="relative mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-ink-950 bg-white/90 pl-4 pr-2 backdrop-blur-xl sm:pl-5">
          <Link to="/dashboard" className="group flex items-center">
            <span className="transition-transform duration-500 ease-spring group-hover:scale-[1.04]">
              <Logo size="sm" />
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {user?.email && (
              <span className="hidden max-w-[16rem] truncate rounded-full bg-peach px-3 py-1 text-xs text-ink-700 sm:inline">
                {user.email}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="group inline-flex h-10 items-center gap-1.5 rounded-full border border-ink-950 px-3.5 text-xs font-semibold text-ink-950 transition hover:bg-ink-950 hover:text-white active:scale-95"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5 transition-transform duration-500 ease-spring group-hover:translate-x-0.5" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Page */}
      <main className="relative flex-1 w-full">
        <Outlet />
      </main>
    </div>
  );
}
