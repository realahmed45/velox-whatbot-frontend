/**
 * Botlify dashboard top bar (Nov 2026) — replaces the old left sidebar.
 *
 *  [logo] [Today Bookings Messages … Settings  More▾]   [search] [bell] [property] [account] [avatar]
 *
 * - Sticky, white, the ONLY backdrop-blur in the shell.
 * - Tabs live in <TopNav/> (sliding black pill, overflow → "More").
 * - Account switcher = separate businesses; PropertySwitcher = hotels inside
 *   this account (only shown when there are 2+).
 * - On < lg the tabs move to the bottom dock (MobileBottomNav).
 */
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import Logo from "@/components/Logo";
import { NotificationBell } from "@/components/notifications";
import TopNav from "./TopNav";
import PropertySwitcher from "./PropertySwitcher";
import AccountSwitcher from "./AccountSwitcher";
import UserMenu from "./UserMenu";

export default function Header({ items = [], badges, onSearchClick, onShortcuts }) {
  return (
    <header className="relative z-30 flex h-[var(--topbar-h)] flex-shrink-0 items-center gap-3 border-b border-ink-950 bg-white px-3 sm:px-5 lg:gap-5 lg:px-6">

      <Link to="/dashboard" className="group flex shrink-0 items-center rounded-lg" aria-label="Botlify — Today">
        <span className="transition-transform duration-300 ease-spring group-hover:-rotate-3 group-active:scale-95">
          <Logo size="sm" />
        </span>
      </Link>

      <span aria-hidden className="hidden h-6 w-px shrink-0 bg-ink-950/20 lg:block" />

      {/* Tabs (desktop) */}
      <div className="hidden min-w-0 flex-1 lg:flex">
        <TopNav items={items} badges={badges} />
      </div>
      <div className="flex-1 lg:hidden" />

      {/* Right cluster */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          onClick={onSearchClick}
          className="group flex h-10 min-w-[40px] items-center justify-center gap-2 rounded-full border border-ink-950/80 bg-cream px-3 text-[13px] text-ink-600 transition hover:border-ink-950 hover:text-ink-950 active:scale-[0.97] xl:min-w-[220px] xl:justify-start"
          aria-label="Search (Ctrl+K)"
          title="Search  ⌘K"
        >
          <Search className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:-rotate-12" />
          <span className="hidden xl:inline">Search or jump to…</span>
          <span className="ml-auto hidden items-center gap-0.5 rounded-full bg-ink-950 px-2 py-0.5 font-mono text-[10.5px] font-medium text-white xl:inline-flex">⌘K</span>
        </button>

        <NotificationBell />

        <PropertySwitcher className="hidden sm:block" />
        <AccountSwitcher className="hidden sm:block" />
        <UserMenu onShortcuts={onShortcuts} />
      </div>
    </header>
  );
}
