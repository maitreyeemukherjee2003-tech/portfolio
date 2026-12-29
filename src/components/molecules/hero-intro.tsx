import { PageHeading } from "@/components/atoms/page-heading";
import { SectionLabel } from "@/components/atoms/section-label";
import { hero } from "@/content/home";
import { site } from "@/content/site";

/** Oversized heading, name, tagline and introduction. */
export function HeroIntro() {
  return (
    <div>
      <SectionLabel>{hero.label}</SectionLabel>
      <PageHeading>{hero.heading}</PageHeading>
      <p className="mt-8 font-sans text-title font-semibold text-primary uppercase">{site.name}</p>
      <p className="mt-2 font-sans text-title font-medium text-primary">{site.tagline}</p>
      <p className="mt-8 max-w-lg">{hero.intro}</p>
    </div>
  );
}
