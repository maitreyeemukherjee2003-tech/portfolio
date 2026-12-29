import { BulletList } from "@/components/atoms/bullet-list";
import { IndexNumber } from "@/components/atoms/index-number";
import type { Service } from "@/content/types";

type ServiceRowProps = { service: Service; number: number };

export function ServiceRow({ service, number }: ServiceRowProps) {
  return (
    <div className="grid gap-6 p-6 lg:grid-cols-3 lg:gap-8 lg:p-8">
      <div className="space-y-4">
        <IndexNumber value={number} />
        <h3 className="font-sans text-title font-semibold tracking-tight uppercase">{service.title}</h3>
      </div>
      <p className="text-muted-foreground">{service.description}</p>
      <BulletList items={service.includes} />
    </div>
  );
}
