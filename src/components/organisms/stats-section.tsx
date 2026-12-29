import { SectionHeader } from "@/components/molecules/section-header";
import { StatItem } from "@/components/molecules/stat-item";
import { results, stats } from "@/content/home";

export function StatsSection() {
  return (
    <section className="border">
      <SectionHeader {...results} />
      <dl className="grid gap-px border-t bg-border md:grid-cols-3">
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </dl>
    </section>
  );
}
