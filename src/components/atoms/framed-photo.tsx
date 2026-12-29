import Image from "next/image";
import type { Photo } from "@/content/types";
import { cn } from "@/lib/utils";

type FramedPhotoProps = { photo: Photo; sizes: string; className?: string; preload?: boolean };

export function FramedPhoto({ photo, sizes, className, preload }: FramedPhotoProps) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      sizes={sizes}
      preload={preload}
      placeholder="blur"
      className={cn("w-full border object-cover", className)}
    />
  );
}
