import type { MetadataRoute } from "next";
import { navigation, site } from "@/content/site";

/** Home plus every page in the main navigation. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...navigation.map((item) => ({ url: `${site.url}${item.href}` }))];
}
