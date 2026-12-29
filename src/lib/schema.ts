import { hero } from "@/content/home";
import { site, socials } from "@/content/site";

const personId = `${site.url}/#person`;

/** schema.org graph describing the site and its owner. */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      jobTitle: site.jobTitle,
      description: site.description,
      url: site.url,
      image: `${site.url}${hero.photo.src.src}`,
      sameAs: socials.map((social) => social.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      description: site.description,
      url: site.url,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
  ],
};
