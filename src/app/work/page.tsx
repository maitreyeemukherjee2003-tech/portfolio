import { CaseStudiesSection } from "@/components/organisms/case-studies-section";
import { ContactSection } from "@/components/organisms/contact-section";
import { FilmSection } from "@/components/organisms/film-section";
import { PageIntro } from "@/components/organisms/page-intro";
import { ReelsSection } from "@/components/organisms/reels-section";
import { site } from "@/content/site";
import { workIntro } from "@/content/work";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  path: "/work",
  title: `Work | ${site.name}`,
  description: workIntro.description,
});

export default function WorkPage() {
  return (
    <>
      <PageIntro {...workIntro} />
      <CaseStudiesSection />
      <FilmSection />
      <ReelsSection />
      <ContactSection />
    </>
  );
}
