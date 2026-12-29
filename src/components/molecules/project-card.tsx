import { ArrowUpRight } from "lucide-react";
import { FramedPhoto } from "@/components/atoms/framed-photo";
import type { Project } from "@/content/types";

export function ProjectCard({ title, summary, disciplines, href, photo }: Project) {
  return (
    <a href={href} className="group flex h-full flex-col bg-background">
      <FramedPhoto photo={photo} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-3/2 border-0" />
      <div className="flex grow justify-between gap-6 p-6 lg:p-8">
        <div className="space-y-4">
          <h3 className="font-sans text-title font-semibold tracking-tight uppercase group-hover:text-primary">
            {title}
          </h3>
          {summary && <p>{summary}</p>}
          <p className="text-sm text-muted-foreground">{disciplines}</p>
        </div>
        <ArrowUpRight aria-hidden className="size-6 shrink-0 text-primary" />
      </div>
    </a>
  );
}
