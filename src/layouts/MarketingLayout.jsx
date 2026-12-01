import { Outlet } from "react-router-dom";
import PublicHeader from "@/components/layout/PublicHeader";
import Footer from "@/components/layout/Footer";
import SupportChat from "@/components/SupportChat";

/**
 * Public marketing shell — white-first, Geist, shared header and footer.
 */
export default function MarketingLayout() {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-white font-geist text-ink-950">
      <PublicHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <SupportChat />
    </div>
  );
}
