import { CalloutBanner } from "@/components/molecules/callout-banner";
import { discoveryCall } from "@/content/home";

export function CtaSection() {
  return (
    <section>
      <CalloutBanner {...discoveryCall} />
    </section>
  );
}
