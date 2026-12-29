import { AboutSection } from "@/components/organisms/about-section";
import { ContactSection } from "@/components/organisms/contact-section";
import { CtaSection } from "@/components/organisms/cta-section";
import { FeaturesSection } from "@/components/organisms/features-section";
import { HeroSection } from "@/components/organisms/hero-section";
import { ProcessSection } from "@/components/organisms/process-section";
import { StatsSection } from "@/components/organisms/stats-section";
import { VentureSection } from "@/components/organisms/venture-section";
import { WorkSection } from "@/components/organisms/work-section";
import { PageLayout } from "@/components/templates/page-layout";

export default function HomePage() {
  return (
    <PageLayout>
      <HeroSection />
      <CtaSection />
      <StatsSection />
      <FeaturesSection />
      <WorkSection />
      <VentureSection />
      <ProcessSection />
      <AboutSection />
      <ContactSection />
    </PageLayout>
  );
}
