import { SocialLinks } from "@/components/molecules/social-links";
import { site, socials } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-360 flex-wrap items-end justify-between gap-8 px-4 py-8 lg:px-8">
        <div>
          <p className="font-sans font-semibold">{site.name}</p>
          <p className="text-sm text-muted-foreground">{site.tagline}</p>
          <p className="mt-6 text-sm text-muted-foreground">© 2026 {site.name}</p>
        </div>
        <SocialLinks links={[...socials, { label: "Email", href: site.emailHref }]} />
      </div>
    </footer>
  );
}
