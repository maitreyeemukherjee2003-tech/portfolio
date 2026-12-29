import { hero } from "@/content/home";
import { packages } from "@/content/services";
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

/** Service packages with prices, for the services page. */
export const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": packages.map((item) => ({
    "@type": "Service",
    name: item.name,
    serviceType: item.label,
    description: item.audience,
    url: `${site.url}/services`,
    provider: { "@id": personId },
    offers: {
      "@type": "Offer",
      price: item.price,
      priceCurrency: "GBP",
      ...(item.monthly && {
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: item.price,
          priceCurrency: "GBP",
          unitCode: "MON",
        },
      }),
    },
  })),
};
