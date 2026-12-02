import { GoogleLogin } from "@react-oauth/google";
import { useAuthStore } from "@/store/authStore";
import api from "@/services/api";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

/**
 * Google sign-in / sign-up, used on the hotel AND agent auth pages.
 * Sends the raw Google credential (ID token) to /auth/google, where the
 * backend verifies it against GOOGLE_CLIENT_ID before trusting the identity.
 *
 * `as` = "hotel" (default) or "agent": tells the backend what kind of account
 * a brand-new Google user is creating, and decides where everyone lands:
 *   agent side → /agent (or /agents/join to finish the agent profile)
 *   hotel side → pricing (new) / dashboard; an agent-only account → /agent
 * `onDone(data)` replaces the redirect (the agent join form uses it to stay put).
 */
export default function GoogleSignInButton({ label = "Continue with Google", as = "hotel", onDone }) {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleSuccess = async (credentialResponse) => {
    try {
      const credential = credentialResponse?.credential;
      if (!credential) throw new Error("No credential returned from Google");

      const ref = searchParams.get("ref") || undefined;
      const { data } = await api.post("/auth/google", { credential, ref, as });

      login(data.user, data.token, data.refreshToken);
      if (onDone) {
        onDone(data);
        return;
      }

      // Honor a post-auth redirect (e.g. a team-invite link) if present.
      const next = searchParams.get("next");
      if (next) {
        navigate(next, { replace: true });
        return;
      }

      const ownsHotel = (data.user?.workspaces || []).length > 0 || !!data.user?.activeWorkspace;

      if (as === "agent") {
        if (data.isAgent) {
          toast.success("Welcome back to your agent dashboard");
          navigate("/agent", { replace: true });
        } else {
          toast.success("Signed in. Finish your agent profile to get your code.");
          navigate("/agents/join", { replace: true });
        }
        return;
      }

      // Hotel side, but this login is only an agent → their agent dashboard.
      if (data.isAgent && !ownsHotel) {
        toast("This is an agent account, so we opened your agent dashboard.", { icon: "🔑" });
        navigate("/agent", { replace: true });
        return;
      }

      toast.success("Welcome!");
      // New Google signups have no plan yet → pick one (card, 3-day trial)
      // before the app. Returning users go to the dashboard; the paywall gate
      // there will redirect them to pricing if their plan lapsed.
      navigate(data.isNew ? "/onboarding/pricing" : "/dashboard", { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Google sign-in failed");
    }
  };

  return (
    <div className="w-full flex justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => toast.error("Google sign-in was cancelled")}
        text={label.toLowerCase().includes("sign up") ? "signup_with" : "continue_with"}
        size="large"
        width="100%"
        theme="outline"
        shape="rectangular"
      />
    </div>
  );
}
