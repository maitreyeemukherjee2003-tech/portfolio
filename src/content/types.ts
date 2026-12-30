import type { StaticImageData } from "next/image";

export type LinkItem = { label: string; href: string };

export type Photo = { src: StaticImageData; alt: string };

export type Stat = { value: string; label: string };

export type IllustrationName = "contentRoadmap" | "ideaToAsset" | "filmToPhone";

export type Feature = { title: string; description: string; tag: string; illustration: IllustrationName };

export type Project = {
  title: string;
  summary?: string;
  disciplines: string;
  href: string;
  photo: Photo;
};

export type Reel = { href: string; photo: Photo };

export type Service = { title: string; description: string; includes: string[] };

export type ServicePackage = {
  label: string;
  name: string;
  price: number;
  monthly: boolean;
  audience: string;
  deliverables: string[];
  exclusions?: string;
};

export type TextBlock = { heading: string; paragraphs: string[] };

export type ProcessStep = { title: string; description: string };
