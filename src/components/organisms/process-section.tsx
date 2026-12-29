import { ProcessStepCard } from "@/components/molecules/process-step-card";
import { SectionHeader } from "@/components/molecules/section-header";
import type { ProcessStep } from "@/content/types";

type ProcessSectionProps = { label: string; heading: string; steps: ProcessStep[] };

export function ProcessSection({ label, heading, steps }: ProcessSectionProps) {
  return (
    <section className="border">
      <SectionHeader label={label} heading={heading} />
      <ol className="grid gap-px border-t bg-border md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <ProcessStepCard step={step} number={index + 1} />
          </li>
        ))}
      </ol>
    </section>
  );
}
