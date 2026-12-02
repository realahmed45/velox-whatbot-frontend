import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/authStore";
import api from "@/services/api";
import toast from "react-hot-toast";
import { Eye, EyeOff, ArrowRight, Wrench } from "lucide-react";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import AccountTypeSwitch from "@/components/auth/AccountTypeSwitch";
import TurnstileWidget, {
  turnstileEnabled,
} from "@/components/auth/TurnstileWidget";
import {
  AUTH_BTN,
  AUTH_EYE,
  AUTH_FIELD,
  AUTH_LABEL,
  AUTH_LINK,
  AUTH_SUB,
  AUTH_TITLE,
  AUTH_DOT,
  AuthDivider,
} from "@/layouts/AuthLayout";


/**
 * Sign in — one page, two clearly labelled doors:
 *   /login         → hotels (inbox, calendar, channels)
 *   /agents/login  → agents (code, hotels, earnings)
 * Same accounts underneath; the label, Google flow and landing page differ.
 */
export default function LoginPage({ as = "hotel" }) {
  const agent = as === "agent";
  const [searchParams] = useSearchParams();
  const next = searchParams.get("next");
  // Team-invite links prefill the invited email so it lines up with the invite.
  const [form, setForm] = useState({
    email: searchParams.get("email") || "",
    password: "",
  });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const { login, devLogin } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (turnstileEnabled && !captcha) {
      toast.error("Please complete the human check");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", {
        ...form,
        "cf-turnstile-token": captcha,
      });
      login(data.user, data.token, data.refreshToken);
      // Honor a post-login redirect (e.g. a team-invite link).
      if (next) {
        toast.success("Welcome back!");
        navigate(next, { replace: true });
        return;
      }
      const ownsHotel = (data.user?.workspaces || []).length > 0 || !!data.user?.activeWorkspace;
      const isAgent = !!data.isAgent || data.user?.role === "consultant";
      if (agent) {
        if (data.isAgent) {
          toast.success("Welcome back to your agent dashboard");
          navigate("/agent", { replace: true });
        } else {
          toast.success("Signed in. Finish your agent profile to get your code.");
          navigate("/agents/join", { replace: true });
        }
        return;
      }
      // Hotel door, but this login is only an agent → their agent dashboard.
      if (isAgent && !ownsHotel) {
        toast("This is an agent account, so we opened your agent dashboard.", { icon: "🔑" });
        navigate("/agent", { replace: true });
        return;
      }
      toast.success("Welcome back!");
      // One identity, many accounts → the account picker lets them choose which
      // hotel to enter (or routes straight through when there's only one / none).
      navigate("/accounts", { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <AccountTypeSwitch active={as} mode="login" className="mb-7" />
      <h1 className={AUTH_TITLE}>
        {agent ? "Agent sign in" : "Hotel sign in"}
        <span className={AUTH_DOT}>.</span>
      </h1>
      <p className={AUTH_SUB}>
        {agent
          ? "Open your agent dashboard: your code, your hotels and your earnings."
          : "Sign in to your hotel's inbox, calendar and booking sites."}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="overflow-hidden rounded-xl">
          <GoogleSignInButton as={as} />
        </div>
        <AuthDivider>or continue with email</AuthDivider>
        <div>
          <label htmlFor="login-email" className={AUTH_LABEL}>
            Email
          </label>
          <input
            id="login-email"
            className={AUTH_FIELD}
            type="email"
            autoComplete="email"
            placeholder={agent ? "you@email.com" : "you@hotel.com"}
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="login-password" className={`${AUTH_LABEL} !mb-0`}>
              Password
            </label>
            <Link
              to={agent ? "/forgot-password?as=agent" : "/forgot-password"}
              className="text-[13px] font-medium text-neutral-600 underline-offset-4 transition-colors hover:text-ink-950 hover:underline hover:decoration-brand-500 hover:decoration-2"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="login-password"
              className={`${AUTH_FIELD} pr-11`}
              type={show ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Your password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              className={AUTH_EYE}
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {turnstileEnabled && <TurnstileWidget onToken={setCaptcha} />}
        <button type="submit" className={AUTH_BTN} disabled={loading}>
          {loading ? "Signing in…" : agent ? "Sign in as agent" : "Sign in as hotel"}
          {!loading && (
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          )}
        </button>
      </form>

      {import.meta.env.DEV && !agent && (
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            devLogin();
            toast.success("Dev session — UI only (no backend)");
            navigate("/dashboard");
          }}
          className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-300 text-[13px] font-medium text-neutral-600 transition-colors hover:border-ink-950 hover:bg-brand-50 hover:text-ink-950"
        >
          <Wrench className="h-4 w-4" /> Enter as Dev (UI only · local)
        </motion.button>
      )}

      <p className="mt-8 text-center text-[14px] text-neutral-600">
        {agent ? "Not an agent yet?" : "New to Botlify?"}{" "}
        <Link to={agent ? "/agents/join" : "/register"} className={AUTH_LINK}>
          {agent ? "Become an agent (free)" : "Create a hotel account"}
        </Link>
      </p>
    </div>
  );
}
