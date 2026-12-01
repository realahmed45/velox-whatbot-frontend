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
    <header className="relative z-30 flex h-[var(--topbar-h)] flex-shrink-0 items-center gap-3 border-b border-ink-200/80 bg-white/75 px-3 shadow-[0_1px_0_rgb(var(--white)/0.6)_inset,0_10px_30px_-24px_rgb(var(--ink-950)/0.35)] backdrop-blur-xl sm:px-5 lg:gap-5 lg:px-6">
      {/* thin brand line on the very top edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent" />

      <Link to="/dashboard" className="group flex shrink-0 items-center rounded-lg" aria-label="Botlify — Today">
        <span className="transition-transform duration-300 ease-spring group-hover:-rotate-3 group-active:scale-95">
          <Logo size="sm" />
        </span>
      </Link>

      <span aria-hidden className="hidden h-6 w-px shrink-0 bg-ink-200 lg:block" />

      {/* Tabs (desktop) */}
      <div className="hidden min-w-0 flex-1 lg:flex">
        <TopNav items={items} badges={badges} />
      </div>
      <div className="flex-1 lg:hidden" />

      {/* Right cluster */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          onClick={onSearchClick}
          className="group flex h-9 items-center gap-2 rounded-[10px] bg-ink-50 px-2.5 text-[13px] text-ink-500 ring-1 ring-ink-200 transition hover:bg-white hover:text-ink-950 hover:ring-brand-300 hover:shadow-[0_0_0_4px_rgb(var(--brand-500)/0.08)] active:scale-[0.97] xl:min-w-[210px]"
          aria-label="Search (Ctrl+K)"
          title="Search  ⌘K"
        >
          <Search className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:-rotate-12" />
          <span className="hidden xl:inline">Search or jump to…</span>
          <span className="ml-auto hidden items-center gap-0.5 rounded-md border border-ink-200 bg-white px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-ink-500 sm:inline-flex">⌘K</span>
        </button>

        <NotificationBell />

        <PropertySwitcher className="hidden sm:block" />
        <AccountSwitcher className="hidden sm:block" />
        <UserMenu onShortcuts={onShortcuts} />
      </div>
    </header>
  );
}
