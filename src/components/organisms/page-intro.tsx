import { PageHeading } from "@/components/atoms/page-heading";
import { SectionLabel } from "@/components/atoms/section-label";
import { TargetIcon } from "@/components/atoms/target-icon";
import { ActionButton } from "@/components/molecules/action-button";
import type { LinkItem } from "@/content/types";

type PageIntroProps = { label: string; heading: string; description?: string; actions?: LinkItem[] };

/** Opening section of every page except the homepage. */
export function PageIntro({ label, heading, description, actions = [] }: PageIntroProps) {
  return (
    <section className="flex justify-between gap-8 pt-8 lg:pt-16">
      <div className="max-w-5xl">
        <SectionLabel>{label}</SectionLabel>
        <PageHeading>{heading}</PageHeading>
        {description && <p className="mt-8 max-w-2xl">{description}</p>}
        {actions.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-4">
            {actions.map((action, index) => (
              <ActionButton key={action.href} action={action} variant={index === 0 ? "default" : "outline"} />
            ))}
          </div>
        )}
      </div>
      <div className="hidden md:block">
        <TargetIcon />
      </div>
    </section>
  );
}
