import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms/json-ld";
import { PageLayout } from "@/components/templates/page-layout";
import { site } from "@/content/site";
import { jetBrainsMono, manrope } from "@/lib/fonts";
import { siteSchema } from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(site.url) };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetBrainsMono.variable}`}>
      <body>
        <JsonLd data={siteSchema} />
        <PageLayout>{children}</PageLayout>
      </body>
    </html>
  );
}
