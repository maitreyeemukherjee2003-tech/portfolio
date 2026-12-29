import { SectionHeading } from "@/components/atoms/section-heading";
import { SectionLabel } from "@/components/atoms/section-label";

type SectionHeaderProps = { label?: string; heading: string; description?: string };

/** Label and large heading on the left, supporting text on the right. */
export function SectionHeader({ label, heading, description }: SectionHeaderProps) {
  return (
    <header className="grid gap-8 p-6 pb-16 lg:grid-cols-3 lg:p-8 lg:pb-20">
      <div className="lg:col-span-2">
        {label && <SectionLabel>{label}</SectionLabel>}
        <SectionHeading>{heading}</SectionHeading>
      </div>
      {description && <p className="text-muted-foreground">{description}</p>}
    </header>
  );
}
