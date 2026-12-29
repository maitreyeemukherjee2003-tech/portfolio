import { ProcessStepCard } from "@/components/molecules/process-step-card";
import { SectionHeader } from "@/components/molecules/section-header";
import { process, processSteps } from "@/content/home";

export function ProcessSection() {
  return (
    <section className="border">
      <SectionHeader {...process} />
      <ol className="grid gap-px border-t bg-border md:grid-cols-3">
        {processSteps.map((step, index) => (
          <li key={step.title}>
            <ProcessStepCard step={step} number={index + 1} />
          </li>
        ))}
      </ol>
    </section>
  );
}
