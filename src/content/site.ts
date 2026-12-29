import type { LinkItem } from "./types";

/** Site-wide details, also used for metadata, schema, robots.txt and the sitemap. */
export const site = {
  url: "https://www.maitreyeem.com",
  name: "Maitreyee Mukherjee",
  shortName: "Maitreyee M.",
  tagline: "Social & Content Marketing",
  jobTitle: "Social media and content marketing specialist",
  description:
    "Social media strategy, content marketing and short-form video for founders and growing brands.",
  email: "hello@maitreyeem.com",
};

export const navigation: LinkItem[] = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const discoveryCallHref = "https://calendar.app.google/SGmZ5fs5h7matuYS6";

export const socials: LinkItem[] = [
  { label: "Instagram", href: "https://www.instagram.com/maitreyeee.m/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/maitreyee-m-136871210/" },
];
