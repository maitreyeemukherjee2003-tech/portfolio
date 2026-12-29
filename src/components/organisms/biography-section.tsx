import { FramedPhoto } from "@/components/atoms/framed-photo";
import { biography } from "@/content/about";

export function BiographySection() {
  return (
    <section aria-label="Biography" className="grid items-end gap-8 lg:grid-cols-12 lg:gap-16">
      <FramedPhoto
        photo={biography.photo}
        sizes="(min-width: 1024px) 40vw, 100vw"
        preload
        className="lg:col-span-5"
      />
      <div className="space-y-6 font-sans text-title/8 lg:col-span-7">
        {biography.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
