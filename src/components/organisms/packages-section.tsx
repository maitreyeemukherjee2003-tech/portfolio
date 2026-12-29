import { PackageCard } from "@/components/molecules/package-card";
import { SectionHeader } from "@/components/molecules/section-header";
import { packageList, packages } from "@/content/services";

export function PackagesSection() {
  return (
    <section id="offers" className="border">
      <SectionHeader {...packageList} />
      <ul className="grid gap-px border-t bg-border lg:grid-cols-3">
        {packages.map((item, index) => (
          <li key={item.name}>
            <PackageCard item={item} number={index + 1} />
          </li>
        ))}
      </ul>
    </section>
  );
}
