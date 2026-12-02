/**
 * Shared bits for the agent program pages: country list, languages, the
 * agent data hook and money formatting.
 */
import { useCallback, useEffect, useState } from "react";
import api from "@/services/api";

// Every ISO 3166-1 country / territory: agents can be from anywhere, none preferred.
const ISO = (
  "AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ " +
  "CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR " +
  "GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP " +
  "KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ " +
  "NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW " +
  "SA SB SC SD SE SG SH SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ " +
  "UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW"
).split(" ");

let names = null;
/** [{ code, name }] for every country, sorted A→Z. No country is preferred. */
export function countries() {
  if (names) return names;
  let dn = null;
  try {
    dn = new Intl.DisplayNames(["en"], { type: "region" });
  } catch {
    /* old browser */
  }
  names = ISO.map((code) => ({ code, name: dn?.of(code) || code })).sort((a, b) => a.name.localeCompare(b.name));
  return names;
}
export const countryName = (code) => countries().find((c) => c.code === code)?.name || code || "";

// A→Z, no language preferred. Agents can add more in their profile notes.
export const LANGUAGES = [
  "Arabic", "Bengali", "Chinese (Mandarin)", "Dutch", "English", "French", "German", "Greek", "Hebrew", "Hindi",
  "Indonesian", "Italian", "Japanese", "Korean", "Malay", "Persian", "Polish", "Portuguese", "Russian", "Spanish",
  "Swahili", "Swedish", "Tagalog", "Thai", "Turkish", "Ukrainian", "Urdu", "Vietnamese",
];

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
