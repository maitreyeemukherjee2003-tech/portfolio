import { FramedPhoto } from "@/components/atoms/framed-photo";
import type { Reel } from "@/content/types";

export function ReelCard({ href, photo }: Reel) {
  return (
    <a href={href} className="block overflow-hidden focus-visible:outline-2 focus-visible:outline-ring">
      <FramedPhoto
        photo={photo}
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="aspect-9/16 border-0 transition-transform hover:scale-105 motion-reduce:transition-none"
      />
    </a>
  );
}
