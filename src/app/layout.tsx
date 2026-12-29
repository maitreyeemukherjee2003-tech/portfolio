import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms/json-ld";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { jetBrainsMono, manrope } from "@/lib/fonts";
import { siteSchema } from "@/lib/schema";
import "./globals.css";

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: hero.photo.src.src, alt: hero.photo.alt }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetBrainsMono.variable}`}>
      <body>
        <JsonLd data={siteSchema} />
        {children}
      </body>
    </html>
  );
}
