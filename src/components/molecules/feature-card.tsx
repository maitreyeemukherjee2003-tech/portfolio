import { DashedRule } from "@/components/atoms/dashed-rule";
import type { Feature } from "@/content/types";
import { FeatureCardArt } from "./feature-card-art";
import { FeatureCardLabel } from "./feature-card-label";

type FeatureCardProps = { feature: Feature; number: number };

export function FeatureCard({ feature, number }: FeatureCardProps) {
  return (
    <article className="group flex h-full flex-col bg-background">
      <FeatureCardLabel tag={feature.tag} number={number} />
      <DashedRule />
      <FeatureCardArt illustration={feature.illustration} />
      <DashedRule />
      <div className="flex grow flex-col justify-between gap-12 p-6 lg:p-8">
        <h3 className="font-sans text-title font-semibold tracking-tight text-balance uppercase">
          {feature.title}
        </h3>
        <p className="text-sm text-muted-foreground">{feature.description}</p>
      </div>
    </article>
  );
}
