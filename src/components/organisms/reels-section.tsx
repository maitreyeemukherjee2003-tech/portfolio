import { ReelCard } from "@/components/molecules/reel-card";
import { SectionHeader } from "@/components/molecules/section-header";
import { reels, shortForm } from "@/content/work";

export function ReelsSection() {
  return (
    <section className="border">
      <SectionHeader heading={shortForm.heading} />
      <ul className="grid grid-cols-2 gap-px border-t bg-border lg:grid-cols-4">
        {reels.map((reel) => (
          <li key={reel.href}>
            <ReelCard {...reel} />
          </li>
        ))}
      </ul>
    </section>
  );
}
