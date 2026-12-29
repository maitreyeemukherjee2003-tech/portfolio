import { JsonLd } from "@/components/atoms/json-ld";
import { CalloutBanner } from "@/components/molecules/callout-banner";
import { Marquee } from "@/components/molecules/marquee";
import { SectionHeader } from "@/components/molecules/section-header";
import { PackagesSection } from "@/components/organisms/packages-section";
import { PageIntro } from "@/components/organisms/page-intro";
import { ProcessSection } from "@/components/organisms/process-section";
import { ServiceListSection } from "@/components/organisms/service-list-section";
import {
  customSupport,
  servicesClosing,
  servicesIntro,
  servicesProcess,
  servicesProcessSteps,
} from "@/content/services";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/metadata";
import { servicesSchema } from "@/lib/schema";

export const metadata = createMetadata({
  path: "/services",
  title: `Services | ${site.name}`,
  description: servicesIntro.description,
});

export default function ServicesPage() {
  const { marquee, ...intro } = servicesIntro;

  return (
    <>
      <JsonLd data={servicesSchema} />
      <PageIntro {...intro} />
      <Marquee message={marquee} />
      <ServiceListSection />
      <PackagesSection />
      <section className="border">
        <SectionHeader {...customSupport} />
      </section>
      <ProcessSection {...servicesProcess} steps={servicesProcessSteps} />
      <CalloutBanner {...servicesClosing} />
    </>
  );
}
