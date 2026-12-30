import { isoPath, type Point3D } from "@/lib/isometric";
import { solid } from "./illustration-frame";

type IsoBlockProps = { x: number; y: number; size: number; height: number };

/** Square block standing on the ground, centred on x,y. */
export function IsoBlock({ x, y, size, height }: IsoBlockProps) {
  const [left, right] = [x - size / 2, x + size / 2];
  const [back, front] = [y - size / 2, y + size / 2];
  const faces: Record<string, Point3D[]> = {
    top: [[left, back, height], [right, back, height], [right, front, height], [left, front, height]],
    front: [[left, front, height], [right, front, height], [right, front, 0], [left, front, 0]],
    side: [[right, front, height], [right, back, height], [right, back, 0], [right, front, 0]],
  };

  return Object.entries(faces).map(([face, corners]) => (
    <path key={face} className={solid} d={`${isoPath(corners)}Z`} />
  ));
}
