import { Menu, X } from "lucide-react";
import { HeaderBar } from "@/components/atoms/header-bar";
import { TargetIcon } from "@/components/atoms/target-icon";
import { LinkRow } from "@/components/molecules/link-row";
import { MenuList } from "@/components/molecules/menu-list";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navigation, site, socials } from "@/content/site";

/** Menu button and the full-page menu it opens. */
export function FullPageMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button>
          <Menu aria-hidden />
          Menu
        </Button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <HeaderBar>
          <span>{site.shortName}</span>
          <SheetClose asChild>
            <Button>
              <X aria-hidden />
              Close
            </Button>
          </SheetClose>
        </HeaderBar>
        <div className="mx-auto flex w-full max-w-360 grow flex-col justify-between gap-12 border-t px-4 py-8 text-primary lg:px-8">
          <nav aria-label="Main">
            <SheetTitle className="mb-8 font-sans text-title font-medium">[Menu]</SheetTitle>
            <MenuList items={[{ label: "Home", href: "/" }, ...navigation]} />
          </nav>
          <div className="flex items-end justify-between">
            <LinkRow links={socials} />
            <TargetIcon />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
