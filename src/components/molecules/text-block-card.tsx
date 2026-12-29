import { SectionHeading } from "@/components/atoms/section-heading";
import type { TextBlock } from "@/content/types";

export function TextBlockCard({ heading, paragraphs }: TextBlock) {
  return (
    <div className="space-y-6 bg-background p-6 lg:p-8 lg:pb-16">
      <SectionHeading className="pb-6 lg:text-heading">{heading}</SectionHeading>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
