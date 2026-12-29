import { AboutSection } from "@/components/organisms/about-section";
import { ContactSection } from "@/components/organisms/contact-section";
import { CtaSection } from "@/components/organisms/cta-section";
import { FeaturesSection } from "@/components/organisms/features-section";
import { HeroSection } from "@/components/organisms/hero-section";
import { ProcessSection } from "@/components/organisms/process-section";
import { StatsSection } from "@/components/organisms/stats-section";
import { VentureSection } from "@/components/organisms/venture-section";
import { WorkSection } from "@/components/organisms/work-section";
import { process, processSteps } from "@/content/home";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  path: "/",
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CtaSection />
      <StatsSection />
      <FeaturesSection />
      <WorkSection />
      <VentureSection />
      <ProcessSection {...process} steps={processSteps} />
      <AboutSection />
      <ContactSection />
    </>
  );
}
