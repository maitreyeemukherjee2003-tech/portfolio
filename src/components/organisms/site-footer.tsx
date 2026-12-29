import { LinkRow } from "@/components/molecules/link-row";
import { navigation, site, socials } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-360 flex-wrap items-end justify-between gap-8 px-4 py-8 lg:px-8">
        <div>
          <p className="font-sans font-semibold">{site.name}</p>
          <p className="text-sm text-muted-foreground">{site.tagline}</p>
          <p className="mt-6 text-sm text-muted-foreground">© 2026 {site.name}</p>
        </div>
        <div className="space-y-4">
          <LinkRow links={navigation} />
          <LinkRow links={[...socials, { label: "Email", href: `mailto:${site.email}` }]} />
        </div>
      </div>
    </footer>
  );
}
