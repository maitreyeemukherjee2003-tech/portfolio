import type { LinkItem } from "./types";

const email = "hello@maitreyeem.com";

/** Site-wide details, also used for metadata, schema, robots.txt and the sitemap. */
export const site = {
  url: "https://www.maitreyeem.com",
  name: "Maitreyee Mukherjee",
  shortName: "Maitreyee M.",
  tagline: "Social & Content Marketing",
  jobTitle: "Social media and content marketing specialist",
  description:
    "Social media strategy, content marketing and short-form video for founders and growing brands.",
  emailHref: `mailto:${email}`,
};

export const navigation: LinkItem[] = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const socials: LinkItem[] = [
  { label: "Instagram", href: "https://www.instagram.com/maitreyeee.m/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/maitreyee-m-136871210/" },
];
