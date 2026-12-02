import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense } from "react";
import lazyWithRetry from "@/utils/lazyWithRetry";
import { Toaster } from "react-hot-toast";
import { useAuthStore, REQUIRE_EMAIL_VERIFICATION } from "@/store/authStore";
import ErrorBoundary from "@/components/ErrorBoundary";
import BrandSpinner from "@/components/ui/BrandSpinner";
import { ConfirmProvider } from "@/components/ui/ConfirmDialog";
import ConnectChannelGate from "@/components/ConnectChannelGate";
import Seo, { HOME_JSONLD } from "@/components/Seo";
import { PAGE_SEO, SEO_PAGES } from "@/data/seoPages";
import { FEATURES } from "@/config/features";
import RequireOnboarding from "@/components/RequireOnboarding";
import RequirePermission from "@/components/RequirePermission";

// Layouts
import DashboardLayout from "@/layouts/DashboardLayout";
import AuthLayout from "@/layouts/AuthLayout";
import MarketingLayout from "@/layouts/MarketingLayout";
import OnboardingLayout from "@/layouts/OnboardingLayout";

// Auth Pages
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";
const VerifyEmailPage = lazyWithRetry(() => import("@/pages/auth/VerifyEmailPage"));
const InvitePage = lazyWithRetry(() => import("@/pages/auth/InvitePage"));
const PayResultPage = lazyWithRetry(() => import("@/pages/PayResultPage"));
const PublicBookingPage = lazyWithRetry(
  () => import("@/pages/PublicBookingPage"),
);
// A hotel's own website at botlify.site/<slug> (public, no auth).
const PublicSitePage = lazyWithRetry(() => import("@/pages/PublicSitePage"));
const AccountPickerPage = lazyWithRetry(
  () => import("@/pages/auth/AccountPickerPage"),
);

// App Pages (lazy-loaded)
const AutomationSetupPage = lazyWithRetry(
  () => import("@/pages/automation/AutomationSetupPage"),
);
const InboxPage = lazyWithRetry(() => import("@/pages/inbox/InboxPage"));
const AiBotPage = lazyWithRetry(() => import("@/pages/ai-bot/AiBotPage"));
const PricingPage = lazyWithRetry(() => import("@/pages/PricingPage"));
const GuidePage = lazyWithRetry(() => import("@/pages/GuidePage"));
const DocsPage = lazyWithRetry(() => import("@/pages/docs/DocsPage"));
const SettingsPage = lazyWithRetry(() => import("@/pages/settings/SettingsPage"));
const FlowBuilderPage = lazyWithRetry(
  () => import("@/pages/flow-builder/FlowBuilderPage"),
);
const CustomFlowsPage = lazyWithRetry(
  () => import("@/pages/flow-builder/CustomFlowsPage"),
);
const BillingPage = lazyWithRetry(() => import("@/pages/billing/BillingPage"));

// Growth tools (lazy-loaded)
const IntegrationsPage = lazyWithRetry(
  () => import("@/pages/integrations/IntegrationsPage"),
);
const AppsIntegrationsPage = lazyWithRetry(
  () => import("@/pages/integrations/AppsIntegrationsPage"),
);
const TeamPage = lazyWithRetry(() => import("@/pages/team/TeamPage"));
const AppointmentsPage = lazyWithRetry(
  () => import("@/pages/appointments/AppointmentsPage"),
);

// Hotel product (lazy-loaded)
const TodayPage = lazyWithRetry(() => import("@/pages/hotel/TodayPage"));
const CalendarPage = lazyWithRetry(() => import("@/pages/hotel/CalendarPage"));
const GuestsPage = lazyWithRetry(() => import("@/pages/hotel/GuestsPage"));
const TrainAiPage = lazyWithRetry(() => import("@/pages/hotel/TrainAiPage"));
const TestAiPage = lazyWithRetry(() => import("@/pages/hotel/TestAiPage"));
const BookingsPage = lazyWithRetry(() => import("@/pages/hotel/BookingsPage"));
const PropertyPage = lazyWithRetry(() => import("@/pages/hotel/PropertyPage"));
const TransfersPage = lazyWithRetry(() => import("@/pages/hotel/TransfersPage"));
const ChannelsPage = lazyWithRetry(() => import("@/pages/hotel/ChannelsPage"));
const ManageWebsitePage = lazyWithRetry(
  () => import("@/pages/website/ManageWebsitePage"),
);

// Consultant program
const ConsultantsLandingPage = lazyWithRetry(
  () => import("@/pages/consultants/ConsultantsLandingPage"),
);
const AgentJoinPage = lazyWithRetry(() => import("@/pages/agents/AgentJoinPage"));
const AgentTermsPage = lazyWithRetry(() => import("@/pages/agents/AgentTermsPage"));
const AgentHelpPage = lazyWithRetry(() => import("@/pages/agents/AgentHelpPage"));
const AgentLayout = lazyWithRetry(() => import("@/layouts/AgentLayout"));
const AgentOverview = lazyWithRetry(() => import("@/pages/agents/AgentPages").then((m) => ({ default: m.AgentOverview })));
const AgentHotels = lazyWithRetry(() => import("@/pages/agents/AgentPages").then((m) => ({ default: m.AgentHotels })));
const AgentEarnings = lazyWithRetry(() => import("@/pages/agents/AgentPages").then((m) => ({ default: m.AgentEarnings })));
const AgentProfile = lazyWithRetry(() => import("@/pages/agents/AgentPages").then((m) => ({ default: m.AgentProfilePage })));

// Onboarding
const ChooseChannelPage = lazyWithRetry(
  () => import("@/pages/onboarding/ChooseChannelPage"),
);
const OnboardingPricingPage = lazyWithRetry(
  () => import("@/pages/onboarding/OnboardingPricingPage"),
);
const BusinessTypePage = lazyWithRetry(
  () => import("@/pages/onboarding/BusinessTypePage"),
);
const HotelSetupPage = lazyWithRetry(
  () => import("@/pages/onboarding/HotelSetupPage"),
);
// The multi-step property-first setup wizard — the default onboarding flow.
const HotelOnboarding = lazyWithRetry(
  () => import("@/pages/onboarding/HotelOnboarding"),
);
const ReactivatePage = lazyWithRetry(() => import("@/pages/onboarding/ReactivatePage"));

// Public
const LandingPage = lazyWithRetry(() => import("@/pages/LandingPage"));
const AdminPage = lazyWithRetry(() => import("@/pages/admin/AdminPage"));
const PrivacyPage = lazyWithRetry(() => import("@/pages/PrivacyPage"));
const TermsPage = lazyWithRetry(() => import("@/pages/TermsPage"));
const ContactPage = lazyWithRetry(() => import("@/pages/ContactPage"));
const HelpPage = lazyWithRetry(() => import("@/pages/HelpPage"));
const SeoLandingPage = lazyWithRetry(() => import("@/pages/seo/SeoLandingPage"));
const NotFoundPage = lazyWithRetry(() => import("@/pages/NotFoundPage"));

const ProtectedRoute = ({ children, loginPath = "/login" }) => {
  const { token } = useAuthStore();
  return token ? children : <Navigate to={loginPath} replace />;
};

/** Agent sign-in: already logged in → the agent dashboard (it sends non-agents to the join form). */
const AgentGuestRoute = ({ children }) => {
  const { token } = useAuthStore();
  return token ? <Navigate to="/agent" replace /> : children;
};

const GuestRoute = ({ children }) => {
  const { token, user } = useAuthStore();
  if (!token) return children;
  // A logged-in but unverified email/password user must finish the 4-digit
  // code step before entering the app — never bounce them to the dashboard.
  if (REQUIRE_EMAIL_VERIFICATION && user && user.isEmailVerified === false) {
    return <Navigate to="/verify-email" replace state={{ email: user.email }} />;
  }
  return <Navigate to="/dashboard" replace />;
};

/** Wraps a hand-built public page with its SEO head tags (src/data/seoPages.js). */
function WithSeo({ path, jsonLd, children }) {
  const m = PAGE_SEO[path] || {};
  return (
    <>
      <Seo title={m.title} description={m.description} path={path} jsonLd={jsonLd} />
      {children}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ConfirmProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3500,
              style: {
                borderRadius: "10px",
                background: "rgb(var(--night-900))",
                color: "#fff",
                fontSize: "13px",
              },
            }}
          />
          <Suspense fallback={<BrandSpinner />}>
            <Routes>
              {/* Public marketing */}
              {/* Agent program: free signup + its own dashboard (no hotel plan) */}
              <Route path="/agents/join" element={<AgentJoinPage />} />
              <Route
                path="/agent"
                element={
                  <ProtectedRoute loginPath="/agents/login">
                    <AgentLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AgentOverview />} />
                <Route path="hotels" element={<AgentHotels />} />
                <Route path="earnings" element={<AgentEarnings />} />
                <Route path="profile" element={<AgentProfile />} />
                <Route path="help" element={<AgentHelpPage />} />
              </Route>
              <Route path="/" element={<WithSeo path="/" jsonLd={HOME_JSONLD}><LandingPage /></WithSeo>} />
              {/* Admin panel — self-contained auth, no user session */}
              <Route path="/admin" element={<AdminPage />} />
              {/* Team-invite landing (self-redirects to login if needed) */}
              <Route path="/invite" element={<InvitePage />} />
              {/* The hotel's own booking page. Public, no OTA, no commission —
                  this is the link a hotel shares with its own guests. */}
              <Route path="/book/:slug" element={<PublicBookingPage />} />
              <Route path="/pay/:result" element={<PayResultPage />} />
              <Route element={<MarketingLayout />}>
                <Route path="/pricing" element={<WithSeo path="/pricing"><PricingPage /></WithSeo>} />
                <Route path="/agents" element={<WithSeo path="/agents"><ConsultantsLandingPage /></WithSeo>} />
                <Route path="/agents/terms" element={<AgentTermsPage />} />
                <Route path="/consultants" element={<Navigate to="/agents" replace />} />
                <Route path="/bali-hotel-channel-manager" element={<Navigate to="/worldwide-hotel-channel-manager" replace />} />
                <Route path="/guide" element={<WithSeo path="/guide"><GuidePage /></WithSeo>} />
                <Route path="/docs" element={<WithSeo path="/docs"><DocsPage /></WithSeo>} />
                <Route path="/help" element={<WithSeo path="/help"><HelpPage /></WithSeo>} />
                <Route path="/contact" element={<WithSeo path="/contact"><ContactPage /></WithSeo>} />
                <Route path="/privacy" element={<WithSeo path="/privacy"><PrivacyPage /></WithSeo>} />
                <Route path="/terms" element={<WithSeo path="/terms"><TermsPage /></WithSeo>} />
                {/* SEO landing pages (incl. /features), all data-driven:
                    src/data/seoPages.js → src/pages/seo/SeoLandingPage.jsx */}
                {SEO_PAGES.map((pg) => (
                  <Route key={pg.path} path={pg.path} element={<SeoLandingPage path={pg.path} />} />
                ))}
              </Route>

              {/* Guest Routes (auth) */}
              <Route element={<AuthLayout />}>
                <Route
                  path="/login"
                  element={
                    <GuestRoute>
                      <LoginPage />
                    </GuestRoute>
                  }
                />
                <Route
                  path="/agents/login"
                  element={
                    <AgentGuestRoute>
                      <LoginPage as="agent" />
                    </AgentGuestRoute>
                  }
                />
                <Route
                  path="/register"
                  element={
                    <GuestRoute>
                      <RegisterPage />
                    </GuestRoute>
                  }
                />
                <Route
                  path="/forgot-password"
                  element={<ForgotPasswordPage />}
                />
                <Route
                  path="/reset-password"
                  element={
                    <GuestRoute>
                      <ResetPasswordPage />
                    </GuestRoute>
                  }
                />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
              </Route>

              {/* App Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <RequireOnboarding>
                      <DashboardLayout />
                    </RequireOnboarding>
                  </ProtectedRoute>
                }
              >
                {/* Today — the home screen (agent chat + pricing + glance) */}
                <Route index element={<TodayPage />} />
                {/* The old pre-pivot overview is gone — Today replaced it.
                    Keep the URL alive so old bookmarks still land somewhere. */}
                <Route
                  path="overview"
                  element={<Navigate to="/dashboard" replace />}
                />

                {/* Hotel product */}
                <Route path="bookings" element={<BookingsPage />} />
                <Route path="calendar" element={<CalendarPage />} />
                <Route path="guests" element={<GuestsPage />} />
                <Route path="train" element={<TrainAiPage />} />
                <Route path="test-ai" element={<TestAiPage />} />
                <Route path="property" element={<PropertyPage />} />
                <Route path="transfers" element={FEATURES.transfers ? <TransfersPage /> : <Navigate to="/dashboard" replace />} />
                <Route path="channels" element={<ChannelsPage />} />
                {/* The hotel's own website — design, content, gallery. */}
                <Route path="website" element={FEATURES.website ? <ManageWebsitePage /> : <Navigate to="/dashboard" replace />} />

                {/* Consultant program */}
                <Route path="agent" element={<Navigate to="/agent" replace />} />
                <Route path="consultant" element={<Navigate to="/agent" replace />} />
                <Route
                  path="automation"
                  element={
                    <RequirePermission perm="automations">
                      <AutomationSetupPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="flows"
                  element={
                    <RequirePermission perm="automations">
                      <CustomFlowsPage />
                    </RequirePermission>
                  }
                />
                {/* Legacy pre-pivot screens. The hotel app covers these now,
                    so the old URLs redirect instead of 404ing. */}
                <Route
                  path="contacts"
                  element={<Navigate to="/dashboard/guests" replace />}
                />
                <Route
                  path="ai-bot"
                  element={
                    <RequirePermission perm="automations">
                      <AiBotPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="settings"
                  element={
                    <RequirePermission perm="settings">
                      <SettingsPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="billing"
                  element={
                    <RequirePermission ownerOnly>
                      <BillingPage />
                    </RequirePermission>
                  }
                />
                <Route path="pricing" element={<PricingPage embedded />} />
                <Route path="guide" element={<GuidePage />} />
                <Route
                  path="flow-builder"
                  element={<Navigate to="/dashboard/automation" replace />}
                />
                <Route
                  path="flow-builder/:flowId"
                  element={
                    <RequirePermission perm="automations">
                      <FlowBuilderPage />
                    </RequirePermission>
                  }
                />

                {/* Growth tools */}
                <Route
                  path="scheduled-posts"
                  element={<Navigate to="/dashboard" replace />}
                />
                <Route
                  path="drip"
                  element={<Navigate to="/dashboard/bookings" replace />}
                />
                <Route
                  path="hashtags"
                  element={<Navigate to="/dashboard" replace />}
                />
                <Route
                  path="integrations"
                  element={
                    <RequirePermission perm="integrations">
                      <IntegrationsPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="apps"
                  element={
                    <RequirePermission perm="integrations">
                      <AppsIntegrationsPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="team"
                  element={
                    <RequirePermission ownerOnly>
                      <TeamPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="appointments"
                  element={
                    <RequirePermission perm="automations">
                      <AppointmentsPage />
                    </RequirePermission>
                  }
                />

                {/* Channel-gated pages */}
                <Route
                  path="inbox"
                  element={
                    <RequirePermission perm="inbox">
                      <ConnectChannelGate feature="Inbox">
                        <InboxPage />
                      </ConnectChannelGate>
                    </RequirePermission>
                  }
                />
                <Route
                  path="broadcasts"
                  element={<Navigate to="/dashboard/bookings" replace />}
                />
                <Route
                  path="analytics"
                  element={<Navigate to="/dashboard" replace />}
                />

                {/* Onboarding inside dashboard shell — redirects for back-compat.
                    Both point at the hotel flow (Botlify onboards a PROPERTY). */}
                <Route
                  path="onboarding"
                  element={<Navigate to="/onboarding/hotel" replace />}
                />
                <Route
                  path="onboarding/instagram"
                  element={<Navigate to="/onboarding/hotel" replace />}
                />
              </Route>

              {/* Account picker — post-login "choose an account" screen. Logged
                  in but NOT behind the onboarding gate (it's the chooser). */}
              <Route
                path="/accounts"
                element={
                  <ProtectedRoute>
                    <AccountPickerPage />
                  </ProtectedRoute>
                }
              />

              {/* Top-level full-screen onboarding (no sidebar) */}
              <Route
                element={
                  <ProtectedRoute>
                    <OnboardingLayout />
                  </ProtectedRoute>
                }
              >
                {/* The setup wizard: property → rooms → channels →
                    messaging → done. /onboarding/hotel is the entry every
                    redirect in the app already points at, so it renders the
                    wizard too. */}
                <Route path="/onboarding" element={<HotelOnboarding />} />
                <Route path="/onboarding/hotel" element={<HotelOnboarding />} />
                {/* The single-field hotel-name page the wizard replaced. Kept
                    reachable by URL; no longer part of the default flow. */}
                <Route
                  path="/onboarding/hotel-quick"
                  element={<HotelSetupPage />}
                />
                <Route
                  path="/onboarding/choose-channel"
                  element={<ChooseChannelPage />}
                />
                <Route
                  path="/onboarding/pricing"
                  element={<OnboardingPricingPage />}
                />
                {/* Old pre-pivot onboarding URL — a hotel sets up its property
                    first. Kept as a redirect so bookmarks don't 404. */}
                <Route
                  path="/onboarding/instagram"
                  element={<Navigate to="/onboarding/hotel" replace />}
                />
                <Route
                  path="/onboarding/business-type"
                  element={<BusinessTypePage />}
                />
                <Route
                  path="/onboarding/reactivate"
                  element={<ReactivatePage />}
                />
              </Route>

              {/* Hotel websites: botlify.site/<slug>[/<page>]. Dynamic
                  segments rank below every static route above, so app pages
                  always win; an unknown slug renders the 404 page itself. */}
              <Route path="/site/:slug" element={<PublicSitePage />} />
              <Route path="/site/:slug/:page" element={<PublicSitePage />} />
              <Route path="/:slug" element={<PublicSitePage />} />
              <Route path="/:slug/:page" element={<PublicSitePage />} />

              {/* 404 catch-all */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ConfirmProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
