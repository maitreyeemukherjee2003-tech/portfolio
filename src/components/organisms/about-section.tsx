import { FramedPhoto } from "@/components/atoms/framed-photo";
import { SectionHeading } from "@/components/atoms/section-heading";
import { SectionLabel } from "@/components/atoms/section-label";
import { ActionButton } from "@/components/molecules/action-button";
import { about } from "@/content/home";

export function AboutSection() {
  return (
    <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
      <FramedPhoto photo={about.photo} sizes="(min-width: 1024px) 40vw, 100vw" className="lg:col-span-5" />
      <div className="space-y-6 lg:col-span-7">
        <SectionLabel>{about.label}</SectionLabel>
        <SectionHeading>{about.heading}</SectionHeading>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-2xl">
            {paragraph}
          </p>
        ))}
        <ActionButton action={about.action} variant="outline" />
      </div>
    </section>
  );
}
