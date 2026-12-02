/**
 * PasswordCard — sign-in methods + "Set a password" / "Change password".
 * Used on the agent profile. (Hotels have the same thing in Settings → Security.)
 *
 * Google-only accounts have no password: they can set one here (POST
 * /auth/set-password) and then sign in either way. Everyone else changes it
 * with their current password (PUT /auth/password), or resets it by email.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Check, Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import api from "@/services/api";
import { useAuthStore } from "@/store/authStore";
import PasswordStrength from "@/components/auth/PasswordStrength";
import { checkPassword } from "@/utils/passwordPolicy";

const INPUT =
  "block h-12 w-full rounded-xl border border-ink-950/80 bg-white px-4 pr-12 text-[15px] text-ink-950 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";
const LABEL = "mb-1.5 block text-[13px] font-semibold text-ink-800";

function PwInput({ id, value, onChange, autoComplete, show, onToggle }) {
  return (
    <div className="relative">
      <input id={id} className={INPUT} type={show ? "text" : "password"} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} />
      <button type="button" onClick={onToggle} className="absolute right-1 top-1 grid h-10 w-10 place-items-center rounded-lg text-ink-500 hover:text-ink-950" aria-label={show ? "Hide password" : "Show password"}>
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

export default function PasswordCard({ forgotPath = "/forgot-password?as=agent", className = "" }) {
  const { user, setUser } = useAuthStore();
  const [status, setStatus] = useState({ loading: true, hasPassword: user?.hasPassword ?? true, hasGoogle: user?.hasGoogle ?? false });
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    api
      .get("/auth/me")
      .then(({ data }) => {
        if (!alive) return;
        setStatus({ loading: false, hasPassword: !!data.user?.hasPassword, hasGoogle: !!data.user?.hasGoogle });
      })
      .catch(() => alive && setStatus((s) => ({ ...s, loading: false })));
    return () => {
      alive = false;
    };
  }, []);

  const strength = checkPassword(form.next, { email: user?.email, name: user?.name });

  const save = async (e) => {
    e.preventDefault();
    if (form.next !== form.confirm) return toast.error("The new passwords don't match");
    if (!strength.ok) return toast.error(strength.message || "Choose a stronger password");
    setSaving(true);
    try {
      if (status.hasPassword) {
        await api.put("/auth/password", { currentPassword: form.current, newPassword: form.next });
        toast.success("Password changed");
      } else {
        await api.post("/auth/set-password", { newPassword: form.next });
        toast.success("Password set. You can now sign in with Google or your email and password.");
        setStatus((s) => ({ ...s, hasPassword: true }));
        setUser?.({ ...user, hasPassword: true });
      }
      setForm({ current: "", next: "", confirm: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't update your password");
    } finally {
      setSaving(false);
    }
  };

  const methods = [
    ["Google", status.hasGoogle],
    ["Email + password", status.hasPassword],
  ];

  return (
    <section className={`rounded-[20px] border border-ink-950 bg-white p-5 sm:p-6 ${className}`}>
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-peach text-brand-600">
          <KeyRound className="h-4 w-4" />
        </span>
        <h2 className="font-display text-[20px] font-extrabold tracking-[-0.03em]">Sign-in &amp; password</h2>
      </div>

      <p className="mt-3 text-[13.5px] text-ink-600">
        Signed in as <b className="break-all text-ink-950">{user?.email}</b>
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {methods.map(([label, on]) => (
          <span key={label} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-semibold ${on ? "bg-emerald-100 text-emerald-800" : "bg-ink-100 text-ink-500"}`}>
            {on && <Check className="h-3.5 w-3.5" />} {label}
            {!on && " · not set"}
          </span>
        ))}
      </div>

      {!status.loading && !status.hasPassword && (
        <p className="mt-4 rounded-xl bg-peach px-4 py-3 text-[13.5px] text-ink-800">
          You signed up with Google, so there's no password yet. Set one to also sign in with your email.
        </p>
      )}

      <form onSubmit={save} className="mt-4 grid gap-4 sm:grid-cols-2">
        {status.hasPassword && (
          <div className="sm:col-span-2">
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="pw-current" className={`${LABEL} !mb-0`}>
                Current password
              </label>
              <Link to={forgotPath} className="text-[12.5px] font-semibold text-brand-600 hover:underline">
                Forgot it?
              </Link>
            </div>
            <PwInput id="pw-current" value={form.current} onChange={(v) => setForm({ ...form, current: v })} autoComplete="current-password" show={show} onToggle={() => setShow((s) => !s)} />
          </div>
        )}
        <div>
          <label htmlFor="pw-next" className={LABEL}>
            {status.hasPassword ? "New password" : "Password"}
          </label>
          <PwInput id="pw-next" value={form.next} onChange={(v) => setForm({ ...form, next: v })} autoComplete="new-password" show={show} onToggle={() => setShow((s) => !s)} />
        </div>
        <div>
          <label htmlFor="pw-confirm" className={LABEL}>
            Repeat it
          </label>
          <PwInput id="pw-confirm" value={form.confirm} onChange={(v) => setForm({ ...form, confirm: v })} autoComplete="new-password" show={show} onToggle={() => setShow((s) => !s)} />
        </div>
        {form.next && (
          <div className="sm:col-span-2">
            <PasswordStrength password={form.next} email={user?.email} name={user?.name} />
          </div>
        )}
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={saving || !form.next || (status.hasPassword && !form.current)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink-950 px-5 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {status.hasPassword ? "Change password" : "Set password"}
          </button>
        </div>
      </form>
    </section>
  );
}
