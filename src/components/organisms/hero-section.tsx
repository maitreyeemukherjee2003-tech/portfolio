import { FramedPhoto } from "@/components/atoms/framed-photo";
import { TargetIcon } from "@/components/atoms/target-icon";
import { HeroActions } from "@/components/molecules/hero-actions";
import { HeroIntro } from "@/components/molecules/hero-intro";
import { Marquee } from "@/components/molecules/marquee";
import { MenuList } from "@/components/molecules/menu-list";
import { SocialLinks } from "@/components/molecules/social-links";
import { hero } from "@/content/home";
import { navigation, socials } from "@/content/site";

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
            <HeroActions />
            <div className="flex items-end justify-between">
              <MenuList items={navigation} />
              <TargetIcon />
            </div>
          </div>
          <div className="hidden text-primary sm:block">
            <SocialLinks links={socials} vertical />
          </div>
        </div>
      </div>
    </section>
  );
}
