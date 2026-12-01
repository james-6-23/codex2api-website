import { HeroSection } from "@/components/home/HeroSection";
import { ChannelsSection } from "@/components/home/ChannelsSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { DemoSection } from "@/components/home/DemoSection";
import { TechSection } from "@/components/home/TechSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";
import { SiteFooter } from "@/components/site/SiteFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        <ChannelsSection />
        <FeaturesSection />
        <DemoSection />
        <TechSection />
        <FAQSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  );
}
