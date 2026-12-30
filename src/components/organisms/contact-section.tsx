import { CalloutBanner } from "@/components/molecules/callout-banner";
import { contact } from "@/content/home";

export function ContactSection() {
  return (
    <section>
      <CalloutBanner {...contact} tone="soft" />
    </section>
  );
}
