import { TextBlockCard } from "@/components/molecules/text-block-card";
import { aboutBlocks } from "@/content/about";

export function AboutDetailsSection() {
  return (
    <section className="grid gap-px border bg-border lg:grid-cols-2">
      {aboutBlocks.map((block) => (
        <TextBlockCard key={block.heading} {...block} />
      ))}
    </section>
  );
}
