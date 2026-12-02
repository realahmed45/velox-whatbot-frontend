/**
 * /agents/join — free agent signup, deliberately nothing like hotel onboarding.
 * Three short steps on a key-tag style card:
 *   1. About you   (name, email, password, phone, country, city, company)
 *   2. Your market (languages, how many hotels you can reach, how you heard)
 *   3. Payouts     (bank, account holder, account number / IBAN, notes; skippable)
 * → POST /consultants/signup → session → /agent (code issued instantly).
 * Or "Sign up with Google" first: that creates the login, and the same form
 * (minus email/password) finishes the agent profile via /consultants/apply.
 * Already logged in? Same as the Google path.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Loader2 } from "lucide-react";
import api from "@/services/api";
import Logo from "@/components/Logo";
import TurnstileWidget, { turnstileEnabled } from "@/components/auth/TurnstileWidget";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import { useAuthStore } from "@/store/authStore";
import { HEARD_FROM, LANGUAGES, REACH, countries } from "./agentShared";
import PayoutFields from "./PayoutFields";
import { AGENT_DEAL, AGENT_MINIMUM_LABEL } from "@/config/agentProgram";

const INPUT =
  "block h-12 w-full rounded-xl border border-ink-950/80 bg-white px-4 text-[15px] text-ink-950 placeholder:text-ink-400 transition-[border-color,box-shadow] focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";
const LABEL = "mb-1.5 block text-[13px] font-semibold text-ink-800";

const STEPS = ["About you", "Your market", "Payouts"];

function Field({ label, hint, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className={LABEL}>{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[12px] text-ink-500">{hint}</span>}
    </label>
  );
}

export default function AgentJoinPage() {
  const navigate = useNavigate();
  const { token, user, login } = useAuthStore();
  const loggedIn = !!token;
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [f, setF] = useState({
    fullName: user?.name || "",
    email: "",
    password: "",
    phone: "",
    country: "",
    city: "",
    companyName: "",
    languages: ["English"],
    expectedHotels: 15,
    heardFrom: "",
    payout: { method: "", wiseEmail: "", bankName: "", accountName: "", accountNumber: "", iban: "", swift: "", notes: "" },
  });
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const setP = (k, v) => setF((x) => ({ ...x, payout: { ...x.payout, [k]: v } }));

  const step1Ok =
    f.fullName.trim().length > 1 &&
    f.phone.trim().length >= 6 &&
    f.country &&
    f.city.trim() &&
    (loggedIn || (/\S+@\S+\.\S+/.test(f.email) && f.password.length >= 8));
  const step2Ok = f.languages.length > 0 && f.expectedHotels > 0;

  const [agreed, setAgreed] = useState(false);

  const submit = async () => {
    if (!agreed) {
      toast.error("Please agree to the Agent Terms first.");
      return;
    }
    if (!loggedIn && turnstileEnabled && !captcha) {
      toast.error("Please complete the human check");
      return;
    }
    setBusy(true);
    try {
      const body = { ...f, acceptTerms: true, "cf-turnstile-token": captcha };
      if (loggedIn) {
        await api.post("/consultants/apply", body);
      } else {
        const { data } = await api.post("/consultants/signup", body);
        login(data.user, data.token, data.refreshToken);
      }
      toast.success("Application sent! We'll review it within a day or two and email you your code.", { duration: 6000 });
      navigate("/agent", { replace: true });
    } catch (e) {
      toast.error(e?.response?.data?.message || "Couldn't create your agent account.");
    } finally {
      setBusy(false);
    }
  };

  const next = () => {
    if (step === 0 && !step1Ok) return toast.error("Fill in the required fields first.");
    if (step === 1 && !step2Ok) return toast.error("Pick at least one language.");
    if (step < 2) setStep(step + 1);
    else submit();
  };

  return (
    <div className="min-h-screen bg-cream font-sans text-ink-950">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to="/" aria-label="Botlify home">
          <Logo size="sm" />
        </Link>
        <Link to={loggedIn ? "/agent" : "/agents/login"} className="text-[14px] font-semibold text-ink-700 hover:text-ink-950">
          {loggedIn ? "Agent dashboard" : "Agent sign in"}
        </Link>
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:pt-10">
        {/* Pitch */}
        <section className="lg:pt-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-600">Become an agent · free · any country</p>
          <h1 className="mt-4 font-display text-[44px] font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-[64px]">
            Sell Botlify. <span className="text-brand-500">Earn every month.</span>
          </h1>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-600">
            Apply in two minutes. We review every application within a day or two, then email you your own agent code. Every
            hotel that joins with your code earns you {AGENT_DEAL}.
          </p>
          <ul className="mt-8 space-y-3 text-[15px] text-ink-800">
            {["Free to join, from any country", "Your code by email once you're approved", "Paid monthly via Wise or bank transfer", "Track every hotel you bring in"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-500 text-onbrand">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* Form card */}
        <section className="relative">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] bg-brand-500" />
          <div className="relative rounded-[24px] border border-ink-950 bg-white p-5 sm:p-8">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-ink-950 px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.14em] text-white">
              You're creating an agent account
            </p>
            {/* stepper */}
            <ol className="mb-7 grid grid-cols-3 gap-2">
              {STEPS.map((s, i) => (
                <li key={s}>
                  <div className={`h-1.5 rounded-full transition-colors ${i <= step ? "bg-brand-500" : "bg-ink-200"}`} />
                  <p className={`mt-2 text-[12px] font-semibold ${i === step ? "text-ink-950" : "text-ink-400"}`}>
                    {i + 1}. {s}
                  </p>
                </li>
              ))}
            </ol>

            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22 }}>
                {step === 0 && !loggedIn && (
                  <div className="mb-5">
                    <GoogleSignInButton
                      as="agent"
                      label="Sign up with Google"
                      onDone={(data) => {
                        if (data.isAgent) {
                          toast.success("You're already an agent. Opening your dashboard.");
                          navigate("/agent", { replace: true });
                          return;
                        }
                        setF((x) => ({ ...x, fullName: x.fullName || data.user?.name || "" }));
                        toast.success("Google connected. Now fill in the rest to get your code.");
                      }}
                    />
                    <div className="mt-5 flex items-center gap-3" role="separator">
                      <span className="h-px flex-1 bg-ink-950/20" />
                      <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-500">or with email</span>
                      <span className="h-px flex-1 bg-ink-950/20" />
                    </div>
                  </div>
                )}
                {step === 0 && loggedIn && user?.email && (
                  <p className="mb-5 rounded-xl bg-peach px-4 py-3 text-[13.5px] text-ink-800">
                    Signed in as <b className="break-all">{user.email}</b>. Fill in the rest to get your agent code.
                  </p>
                )}
                {step === 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name *" className="sm:col-span-2">
                      <input className={INPUT} value={f.fullName} onChange={(e) => set("fullName", e.target.value)} autoComplete="name" />
                    </Field>
                    {!loggedIn && (
                      <>
                        <Field label="Email *">
                          <input className={INPUT} type="email" value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
                        </Field>
                        <Field label="Password *" hint="At least 8 characters, with letters and numbers.">
                          <div className="relative">
                            <input className={`${INPUT} pr-12`} type={show ? "text" : "password"} value={f.password} onChange={(e) => set("password", e.target.value)} autoComplete="new-password" />
                            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-1 top-1 grid h-10 w-10 place-items-center rounded-lg text-ink-500 hover:text-ink-950" aria-label={show ? "Hide password" : "Show password"}>
                              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </Field>
                      </>
                    )}
                    <Field label="Phone *">
                      <input className={INPUT} type="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="With country code, e.g. +44 …" autoComplete="tel" />
                    </Field>
                    <Field label="Country *">
                      <select className={INPUT} value={f.country} onChange={(e) => set("country", e.target.value)}>
                        <option value="">Choose your country</option>
                        {countries().map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="City *">
                      <input className={INPUT} value={f.city} onChange={(e) => set("city", e.target.value)} placeholder="Your city" autoComplete="address-level2" />
                    </Field>
                    <Field label="Company / agency" hint="Optional">
                      <input className={INPUT} value={f.companyName} onChange={(e) => set("companyName", e.target.value)} autoComplete="organization" />
                    </Field>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <span className={LABEL}>Languages you speak *</span>
                      <div className="flex flex-wrap gap-2">
                        {LANGUAGES.map((l) => {
                          const on = f.languages.includes(l);
                          return (
                            <button
                              key={l}
                              type="button"
                              onClick={() => set("languages", on ? f.languages.filter((x) => x !== l) : [...f.languages, l])}
                              className={`h-10 rounded-full border px-4 text-[13.5px] font-medium transition-colors ${on ? "border-brand-500 bg-brand-500 text-onbrand" : "border-ink-950 bg-white text-ink-950 hover:bg-peach"}`}
                              aria-pressed={on}
                            >
                              {l}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <span className={LABEL}>How many hotels can you reach? *</span>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {REACH.map((r) => (
                          <button
                            key={r.value}
                            type="button"
                            onClick={() => set("expectedHotels", r.value)}
                            className={`h-12 rounded-xl border text-[14px] font-semibold transition-colors ${f.expectedHotels === r.value ? "border-ink-950 bg-ink-950 text-white" : "border-ink-950 bg-white hover:bg-peach"}`}
                            aria-pressed={f.expectedHotels === r.value}
                          >
                            {r.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <Field label="How did you hear about Botlify?">
                      <select className={INPUT} value={f.heardFrom} onChange={(e) => set("heardFrom", e.target.value)}>
                        <option value="">Choose one</option>
                        {HEARD_FROM.map((h) => (
                          <option key={h}>{h}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <p className="rounded-xl bg-peach px-4 py-3 text-[13.5px] text-ink-800 sm:col-span-2">
                      Where we send your commission each month (in USD, from {AGENT_MINIMUM_LABEL}). You can skip this and add it later from your dashboard.
                    </p>
                    <PayoutFields payout={f.payout} setP={setP} className="sm:col-span-2" />
                    <label className="flex items-start gap-3 rounded-xl border border-ink-950 bg-white p-3.5 text-[14px] sm:col-span-2">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        required
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[#F97316]"
                      />
                      <span>
                        I agree to the{" "}
                        <Link to="/agents/terms" target="_blank" className="font-semibold text-brand-600 underline">
                          Agent Terms
                        </Link>{" "}
                        <span className="text-ink-500">(required)</span>
                      </span>
                    </label>
                    {!loggedIn && turnstileEnabled && (
                      <div className="sm:col-span-2">
                        <TurnstileWidget onToken={setCaptcha} />
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              {step > 0 ? (
                <button type="button" onClick={() => setStep(step - 1)} className="inline-flex h-12 items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold text-ink-700 hover:text-ink-950">
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              ) : (
                <span className="text-[13px] text-ink-500">
                  Hotel owner? <Link to="/register" className="font-semibold text-brand-600 hover:underline">Start a free trial</Link>
                </span>
              )}
              <div className="flex gap-2">
                {step === 2 && (
                  <button type="button" disabled={busy || !agreed} onClick={submit} className="h-12 rounded-full border-[1.5px] border-ink-950 px-5 text-[14px] font-semibold hover:bg-ink-950 hover:text-white disabled:opacity-50">
                    Skip payout for now
                  </button>
                )}
                <button
                  type="button"
                  disabled={busy || (step === 0 && !step1Ok) || (step === 1 && !step2Ok) || (step === 2 && !agreed)}
                  onClick={next}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-500 px-6 text-[15px] font-semibold text-onbrand transition-transform hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
                >
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                  {step < 2 ? "Continue" : "Send my application"}
                  {!busy && <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-[12.5px] text-ink-500">
            Joining also means you accept our <Link to="/terms" className="underline">Terms</Link> and <Link to="/privacy" className="underline">Privacy Policy</Link>.
          </p>
        </section>
      </main>
    </div>
  );
}
