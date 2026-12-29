import { FramedPhoto } from "@/components/atoms/framed-photo";
import { TargetIcon } from "@/components/atoms/target-icon";
import { HeroActions } from "@/components/molecules/hero-actions";
import { HeroIntro } from "@/components/molecules/hero-intro";
import { Marquee } from "@/components/molecules/marquee";
import { VerticalLinks } from "@/components/molecules/vertical-links";
import { hero } from "@/content/home";
import { socials } from "@/content/site";

/** Photo on the left, introduction on the right. */
export function HeroSection() {
  return (
    <section className="space-y-8">
      <Marquee message={hero.marquee} />
      <div className="grid gap-8 lg:grid-cols-2">
        <FramedPhoto photo={hero.photo} sizes="(min-width: 1024px) 50vw, 100vw" preload className="lg:h-full" />
        <div className="flex justify-between gap-8">
          <div className="flex grow flex-col justify-between gap-12">
            <HeroIntro />
            <div className="flex flex-wrap items-end justify-between gap-8">
              <HeroActions />
              <TargetIcon />
            </div>
          </div>
          <div className="hidden sm:block">
            <VerticalLinks links={socials} />
          </div>
        </div>
      </div>
    </section>
  );
}
