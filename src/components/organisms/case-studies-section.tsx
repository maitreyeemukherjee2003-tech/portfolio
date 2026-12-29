import { CaseStudyLink } from "@/components/molecules/case-study-link";
import { ProjectCard } from "@/components/molecules/project-card";
import { caseStudies } from "@/content/work";

export function CaseStudiesSection() {
  return (
    <section>
      <h2 className="sr-only">Case studies</h2>
      <ul className="grid gap-px border bg-border md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((project) => (
          <li key={project.title}>
            <ProjectCard {...project} />
          </li>
        ))}
        <li>
          <CaseStudyLink />
        </li>
      </ul>
    </section>
  );
}
