import { SectionHeading } from "@/components/atoms/section-heading";
import { SectionLabel } from "@/components/atoms/section-label";
import type { LinkItem } from "@/content/types";
import { cn } from "@/lib/utils";
import { ActionButton } from "./action-button";

type CalloutBannerProps = {
  label?: string;
  heading: string;
  description?: string;
  action: LinkItem;
  note?: string;
  tone?: "strong" | "soft";
};

/** Color block with one clear action: burgundy by default, or a soft pink wash. */
export function CalloutBanner({
  label,
  heading,
  description,
  action,
  note,
  tone = "strong",
}: CalloutBannerProps) {
  const isStrong = tone === "strong";

  return (
    <div
      className={cn(
        "grid items-end gap-8 p-6 lg:grid-cols-3 lg:p-8",
        isStrong ? "gradient-burgundy text-primary-foreground" : "gradient-blush text-primary",
      )}
    >
      <div className="lg:col-span-2 lg:pt-24">
        {label && <SectionLabel className="text-current">{label}</SectionLabel>}
        <SectionHeading>{heading}</SectionHeading>
      </div>
      <div className="space-y-6">
        {description && <p>{description}</p>}
        <ActionButton action={action} variant={isStrong ? "secondary" : "default"} />
        {note && <p className="text-sm">{note}</p>}
      </div>
    </div>
  );
}
