import { Link } from "react-router-dom";
import { BadgeDollarSign, Hotel } from "lucide-react";

/**
 * "Hotel | Agent" switch at the top of every sign-in and sign-up form, so
 * nobody is unsure which kind of account they are using.
 *   active: "hotel" | "agent"     mode: "login" | "signup"
 */
const ROUTES = {
  login: { hotel: "/login", agent: "/agents/login" },
  signup: { hotel: "/register", agent: "/agents/join" },
};

export default function AccountTypeSwitch({ active = "hotel", mode = "login", className = "" }) {
  const items = [
    { key: "hotel", label: "Hotel", hint: mode === "login" ? "Hotel sign in" : "Hotel sign up", Icon: Hotel },
    { key: "agent", label: "Agent", hint: mode === "login" ? "Agent sign in" : "Become an agent", Icon: BadgeDollarSign },
  ];
  return (
    <div className={className}>
      <p className="mb-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink-500">
        {mode === "login" ? "Signing in as" : "Signing up as"}
      </p>
      <div role="tablist" aria-label="Account type" className="grid grid-cols-2 gap-1 rounded-full border border-ink-950 bg-cream p-1">
        {items.map(({ key, label, hint, Icon }) => {
          const on = key === active;
          return (
            <Link
              key={key}
              to={ROUTES[mode][key]}
              replace
              role="tab"
              aria-selected={on}
              aria-label={hint}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-full text-[14px] font-semibold transition-colors ${
                on ? "bg-ink-950 text-white" : "text-ink-700 hover:bg-peach hover:text-ink-950"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={2} /> {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
