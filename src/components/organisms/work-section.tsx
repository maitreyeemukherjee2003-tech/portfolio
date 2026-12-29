import { ActionButton } from "@/components/molecules/action-button";
import { ProjectCard } from "@/components/molecules/project-card";
import { SectionHeader } from "@/components/molecules/section-header";
import { projects, work } from "@/content/home";

export function WorkSection() {
  return (
    <section id="work" className="border">
      <SectionHeader label={work.label} heading={work.heading} />
      <ul className="grid gap-px border-y bg-border md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
      <div className="p-6 lg:p-8">
        <ActionButton action={work.allWork} variant="outline" />
      </div>
    </section>
  );
}
