import { FramedPhoto } from "@/components/atoms/framed-photo";
import { SectionHeader } from "@/components/molecules/section-header";
import { film } from "@/content/work";

export function FilmSection() {
  return (
    <section className="border">
      <SectionHeader heading={film.heading} action={{ label: "Watch the showreel", href: film.href }} />
      <a href={film.href}>
        <FramedPhoto photo={film.photo} sizes="100vw" className="border-0 border-t" />
      </a>
    </section>
  );
}
