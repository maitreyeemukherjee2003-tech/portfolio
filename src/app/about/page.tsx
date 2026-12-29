import { AboutDetailsSection } from "@/components/organisms/about-details-section";
import { BiographySection } from "@/components/organisms/biography-section";
import { ContactSection } from "@/components/organisms/contact-section";
import { PageIntro } from "@/components/organisms/page-intro";
import { aboutIntro, biography } from "@/content/about";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  path: "/about",
  title: `About | ${site.name}`,
  description: biography.paragraphs[0],
});

export default function AboutPage() {
  return (
    <>
      <PageIntro {...aboutIntro} />
      <BiographySection />
      <AboutDetailsSection />
      <ContactSection />
    </>
  );
}
