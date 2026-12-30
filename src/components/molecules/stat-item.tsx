import type { Stat } from "@/content/types";

export function StatItem({ value, label }: Stat) {
  return (
    <div className="flex flex-col-reverse justify-end gap-4 bg-secondary p-6 lg:p-8">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-sans text-display font-medium tracking-tight text-primary">{value}</dd>
    </div>
  );
}
