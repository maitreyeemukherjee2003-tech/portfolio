import { SectionHeader } from "@/components/molecules/section-header";
import { ServiceRow } from "@/components/molecules/service-row";
import { serviceItems, serviceList } from "@/content/services";

export function ServiceListSection() {
  return (
    <section className="border">
      <SectionHeader {...serviceList} />
      <ol className="divide-y border-t">
        {serviceItems.map((service, index) => (
          <li key={service.title}>
            <ServiceRow service={service} number={index + 1} />
          </li>
        ))}
      </ol>
    </section>
  );
}
