/**
 * Botlify — public homepage (Dec 2026 redesign).
 *
 * White-first, orange brand, near-black used once (the AI demo band) and in
 * the footer. Hero (live inbox demo) → channel marquee → bento features →
 * how it works (scroll-drawn line) → AI demo (black) → facts → pricing →
 * FAQ → final CTA → footer.
 */
import PublicHeader from "@/components/layout/PublicHeader";
import Footer from "@/components/layout/Footer";
import SupportChat from "@/components/SupportChat";
import HomeHero from "@/pages/landing/HomeHero";
import { AiDemo, Bento, ChannelMarquee, FAQ, Facts, FinalCTA, HowItWorks, Pricing, SyncBeams } from "@/pages/landing/HomeSections";

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white font-geist text-ink-950 antialiased selection:bg-brand-200 selection:text-ink-950">
      <PublicHeader />
      <main>
        <HomeHero />
        <ChannelMarquee />
        <SyncBeams />
        <Bento />
        <HowItWorks />
        <AiDemo />
        <Facts />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <SupportChat />
    </div>
  );
}
