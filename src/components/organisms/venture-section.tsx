import { CornerMarks } from "@/components/atoms/corner-marks";
import { CreatorNetworkIllustration } from "@/components/atoms/illustrations/creator-network-illustration";
import { SectionHeading } from "@/components/atoms/section-heading";
import { SectionLabel } from "@/components/atoms/section-label";
import { ActionButton } from "@/components/molecules/action-button";
import { venture } from "@/content/home";

/** Introduces NUV, Maitreyee's own platform. */
export function VentureSection() {
  return (
    <section className="grid border lg:grid-cols-2">
      <div className="p-6 lg:px-8 lg:py-24">
        <SectionLabel>{venture.label}</SectionLabel>
        <SectionHeading className="text-primary">{venture.heading}</SectionHeading>
        <p className="mt-8 mb-8 max-w-lg">{venture.description}</p>
        <ActionButton action={venture.action} />
      </div>
      <div className="group gradient-blush relative flex items-center justify-center border-t text-primary py-16 lg:border-t-0 lg:border-l">
        <div className="drafting-grid absolute inset-0" />
        <CornerMarks />
        <CreatorNetworkIllustration />
      </div>
    </section>
  );
}
