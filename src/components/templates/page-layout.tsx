import { SiteFooter } from "@/components/organisms/site-footer";
import { SiteHeader } from "@/components/organisms/site-header";

/** Header, evenly spaced sections and footer. */
export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top">
      <SiteHeader />
      <main className="mx-auto max-w-360 space-y-16 px-4 py-8 lg:space-y-24 lg:px-8 lg:pb-24">{children}</main>
      <SiteFooter />
    </div>
  );
}
