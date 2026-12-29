import { IndexNumber } from "@/components/atoms/index-number";
import type { ProcessStep } from "@/content/types";

type ProcessStepCardProps = { step: ProcessStep; number: number };

export function ProcessStepCard({ step, number }: ProcessStepCardProps) {
  return (
    <div className="h-full space-y-4 bg-background p-6 lg:p-8">
      <IndexNumber value={number} />
      <h3 className="font-sans text-title font-semibold tracking-tight uppercase">{step.title}</h3>
      <p className="text-sm text-muted-foreground">{step.description}</p>
    </div>
  );
}
