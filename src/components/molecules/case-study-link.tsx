import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/atoms/section-heading";
import { fullCaseStudy } from "@/content/work";

/** Solid tile that completes the project grid. */
export function CaseStudyLink() {
  return (
    <a
      href={fullCaseStudy.href}
      className="flex h-full flex-col justify-between gap-16 gradient-burgundy p-6 text-primary-foreground transition-colors hover:text-accent lg:p-8"
    >
      <ArrowUpRight aria-hidden className="size-16" />
      <div>
        <SectionHeading className="lg:text-heading">{fullCaseStudy.heading}</SectionHeading>
        <p className="mt-4">{fullCaseStudy.description}</p>
      </div>
    </a>
  );
}
