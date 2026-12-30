import { CornerMarks } from "@/components/atoms/corner-marks";
import { illustrations } from "@/components/atoms/illustrations";
import type { IllustrationName } from "@/content/types";

/** Line drawing that darkens over a drafting grid when the card is hovered. */
export function FeatureCardArt({ illustration }: { illustration: IllustrationName }) {
  const Illustration = illustrations[illustration];

  return (
    <div className="relative flex justify-center py-16 text-muted-foreground/60 transition-colors group-hover:text-primary">
      <div className="absolute inset-0 bg-secondary opacity-0 transition-opacity group-hover:opacity-100">
        <div className="drafting-grid absolute inset-0" />
        <CornerMarks />
      </div>
      <Illustration />
    </div>
  );
}
