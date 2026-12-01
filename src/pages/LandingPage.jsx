/**
 * Botlify — public homepage (owner's design, Dec 2026).
 * Hero (night desk) → orange marquee → key rack → how it works (ticket stubs)
 * → try it → pricing (room keys) → FAQ → door-hanger CTA → footer.
 */
import PublicHeader from "@/components/layout/PublicHeader";
import Footer from "@/components/layout/Footer";
import SupportChat from "@/components/SupportChat";
import HomeHero from "@/pages/landing/HomeHero";
import { AiDemo, ChannelMarquee, FAQ, FinalCTA, HowItWorks, KeyRack, Pricing } from "@/pages/landing/HomeSections";

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-cream font-sans text-ink-950 antialiased selection:bg-brand-200 selection:text-ink-950">
      <PublicHeader />
      <main>
        <HomeHero />
        <ChannelMarquee />
        <KeyRack />
        <HowItWorks />
        <AiDemo />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <SupportChat />
    </div>
  );
}
