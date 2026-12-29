import { FeatureCard } from "@/components/molecules/feature-card";
import { SectionHeader } from "@/components/molecules/section-header";
import { features, services } from "@/content/home";

export function FeaturesSection() {
  return (
    <section id="services" className="border">
      <SectionHeader {...services} />
      <ul className="grid gap-px border-t bg-border lg:grid-cols-3">
        {features.map((feature, index) => (
          <li key={feature.title}>
            <FeatureCard feature={feature} number={index + 1} />
          </li>
        ))}
      </ul>
    </section>
  );
}
