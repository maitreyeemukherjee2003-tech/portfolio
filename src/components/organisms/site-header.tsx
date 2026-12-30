import { HeaderBar } from "@/components/atoms/header-bar";
import { SmartLink } from "@/components/atoms/smart-link";
import { site } from "@/content/site";
import { FullPageMenu } from "./full-page-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-primary/20 bg-background/80 backdrop-blur-md">
      <HeaderBar>
        <SmartLink href="/">{site.shortName}</SmartLink>
        <FullPageMenu />
      </HeaderBar>
    </header>
  );
}
