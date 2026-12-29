import { Button } from "@/components/ui/button";
import { navigation, site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between px-4 font-sans lg:px-8">
        <a href="#top" className="font-semibold">
          {site.shortName}
        </a>
        <nav aria-label="Main" className="hidden gap-8 text-sm font-medium md:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="underline-offset-4 hover:underline">
              {item.label}
            </a>
          ))}
        </nav>
        <Button asChild className="md:hidden">
          <a href="#contact">Contact</a>
        </Button>
      </div>
    </header>
  );
}
