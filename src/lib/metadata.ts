import type { Metadata } from "next";
import { hero } from "@/content/home";
import { site } from "@/content/site";

type PageMetadata = { path: string; title: string; description: string };

/** Title, description, canonical URL and share image for one page. */
export function createMetadata({ path, title, description }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title,
      description,
      images: [{ url: hero.photo.src.src, alt: hero.photo.alt }],
    },
    twitter: { card: "summary_large_image" },
  };
}
