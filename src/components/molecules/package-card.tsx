import { BulletList } from "@/components/atoms/bullet-list";
import { DashedRule } from "@/components/atoms/dashed-rule";
import type { ServicePackage } from "@/content/types";
import { ActionButton } from "./action-button";
import { FeatureCardLabel } from "./feature-card-label";
import { PackagePrice } from "./package-price";

type PackageCardProps = { item: ServicePackage; number: number };

export function PackageCard({ item, number }: PackageCardProps) {
  return (
    <article className="group flex h-full flex-col bg-background">
      <FeatureCardLabel tag={item.label} number={number} />
      <DashedRule />
      <div className="space-y-6 p-6 lg:p-8">
        <PackagePrice price={item.price} monthly={item.monthly} />
        <h3 className="font-sans text-title font-semibold tracking-tight uppercase">{item.name}</h3>
        <p className="text-sm text-muted-foreground">{item.audience}</p>
      </div>
      <DashedRule />
      <div className="flex grow flex-col items-start justify-between gap-8 p-6 lg:p-8">
        <div className="space-y-6">
          <BulletList items={item.deliverables} />
          {item.exclusions && <p className="text-sm text-muted-foreground italic">{item.exclusions}</p>}
        </div>
        <ActionButton action={{ label: "Enquire about this package", href: "/contact" }} variant="outline" />
      </div>
    </article>
  );
}
