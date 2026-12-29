import type { StaticImageData } from "next/image";

export type LinkItem = { label: string; href: string };

export type Photo = { src: StaticImageData; alt: string };

export type Stat = { value: string; label: string };

export type IllustrationName = "prism" | "cube" | "orbit" | "layers";

export type Feature = { title: string; description: string; tag: string; illustration: IllustrationName };

export type Project = { title: string; disciplines: string; href: string; photo: Photo };

export type ProcessStep = { title: string; description: string };
