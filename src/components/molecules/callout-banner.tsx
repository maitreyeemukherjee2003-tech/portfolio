import { SectionHeading } from "@/components/atoms/section-heading";
import { SectionLabel } from "@/components/atoms/section-label";
import type { LinkItem } from "@/content/types";
import { ActionButton } from "./action-button";

type CalloutBannerProps = {
  label?: string;
  heading: string;
  description?: string;
  action: LinkItem;
  note?: string;
};

/** Solid color block with one clear action. */
export function CalloutBanner({ label, heading, description, action, note }: CalloutBannerProps) {
  return (
    <div className="grid items-end gap-8 bg-primary p-6 text-primary-foreground lg:grid-cols-3 lg:p-8">
      <div className="lg:col-span-2 lg:pt-24">
        {label && <SectionLabel className="text-primary-foreground">{label}</SectionLabel>}
        <SectionHeading>{heading}</SectionHeading>
      </div>
      <div className="space-y-6">
        {description && <p>{description}</p>}
        <ActionButton action={action} variant="secondary" />
        {note && <p className="text-sm">{note}</p>}
      </div>
    </div>
  );
}
