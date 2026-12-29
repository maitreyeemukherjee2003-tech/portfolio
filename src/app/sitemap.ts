import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Add an entry here for every new page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }];
}
