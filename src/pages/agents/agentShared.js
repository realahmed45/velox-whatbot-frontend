/**
 * Shared bits for the agent program pages: country list, languages, the
 * agent data hook and money formatting.
 */
import { useCallback, useEffect, useState } from "react";
import api from "@/services/api";

const ISO =
  "AE AR AT AU BD BE BG BH BR CA CH CL CN CO CY CZ DE DK EE EG ES FI FJ FR GB GE GH GR HK HR HU ID IE IL IN IS IT JO JP KE KH KR KW KZ LA LK LT LU LV MA MM MO MT MU MV MX MY NG NL NO NP NZ OM PE PH PK PL PT QA RO RS RU SA SE SG SI SK TH TR TW TZ UA UG US UY UZ VN ZA".split(" ");

let names = null;
/** [{ code, name }] sorted by name, Indonesia first (our home market). */
export function countries() {
  if (names) return names;
  let dn = null;
  try {
    dn = new Intl.DisplayNames(["en"], { type: "region" });
  } catch {
    /* old browser */
  }
  const list = ISO.map((code) => ({ code, name: dn?.of(code) || code })).sort((a, b) => a.name.localeCompare(b.name));
  const id = list.findIndex((c) => c.code === "ID");
  if (id > 0) list.unshift(...list.splice(id, 1));
  names = list;
  return list;
}
export const countryName = (code) => countries().find((c) => c.code === code)?.name || code || "";

export const LANGUAGES = ["English", "Bahasa Indonesia", "Mandarin", "Spanish", "French", "German", "Arabic", "Hindi", "Thai", "Vietnamese", "Japanese", "Korean", "Russian", "Portuguese", "Italian", "Dutch"];

export const HEARD_FROM = ["A friend or colleague", "A hotel I work with", "Google search", "Social media", "An event or meetup", "Other"];

export const REACH = [
  { value: 5, label: "1–5 hotels" },
  { value: 15, label: "6–20 hotels" },
  { value: 35, label: "21–50 hotels" },
  { value: 75, label: "50+ hotels" },
];

export const money = (a, c = "USD") =>
  `${c === "USD" ? "$" : `${c} `}${Number(a || 0).toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: Number(a) % 1 ? 2 : 0 })}`;

export const shareLink = (code) => `https://www.botlify.site/register?ref=${encodeURIComponent(code || "")}`;

/** Loads the agent profile, stats, ledger and hotels. `notAgent` = logged in but not in the program. */
export function useAgent() {
  const [state, setState] = useState({ loading: true, notAgent: false, error: "", consultant: null, stats: null, entries: [], hotels: [] });
  const load = useCallback(async () => {
    try {
      const [me, hotels] = await Promise.all([api.get("/consultants/me"), api.get("/consultants/me/hotels")]);
      setState({
        loading: false,
        notAgent: false,
        error: "",
        consultant: me.data.consultant,
        stats: me.data.stats,
        entries: me.data.entries || [],
        hotels: hotels.data.hotels || [],
      });
    } catch (e) {
      if (e?.response?.status === 404) setState((s) => ({ ...s, loading: false, notAgent: true }));
      else setState((s) => ({ ...s, loading: false, error: e?.response?.data?.message || "Couldn't load your agent account." }));
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  return { ...state, reload: load, setConsultant: (c) => setState((s) => ({ ...s, consultant: c })) };
}

/** Sum of a ledger status across currencies, in USD only (what we display). */
export function totals(stats) {
  const usd = (stats?.byCurrency || []).find((c) => c.currency === "USD") || { accrued: 0, verified: 0, paid: 0 };
  return { pending: usd.accrued + usd.verified, paid: usd.paid, earned: usd.accrued + usd.verified + usd.paid };
}
