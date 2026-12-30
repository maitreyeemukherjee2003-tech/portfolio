import { GradientBackdrop } from "@/components/atoms/gradient-backdrop";
import { SiteFooter } from "@/components/organisms/site-footer";
import { SiteHeader } from "@/components/organisms/site-header";

/** Header, evenly spaced sections and footer. */
export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      <GradientBackdrop />
      <SiteHeader />
      <main className="mx-auto w-full max-w-360 grow space-y-16 px-4 py-8 lg:space-y-24 lg:px-8 lg:pb-24">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
