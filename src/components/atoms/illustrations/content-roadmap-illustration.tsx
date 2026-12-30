import { floorTransform, isoPath, pointTransform, type Point3D } from "@/lib/isometric";
import { accent, dashed, IllustrationFrame, solid } from "./illustration-frame";
import { IsoBlock } from "./iso-block";

/** Top centre of each planned post, listed back to front so nearer ones overlap. */
const posts: Point3D[] = [
  [-48, -16, 28],
  [16, -16, 48],
  [-48, 48, 12],
];

/** Social strategy: a content calendar where each post steps up towards the target. */
export function ContentRoadmapIllustration() {
  return (
    <IllustrationFrame>
      <g transform="translate(0 28)">
        <g transform={floorTransform()}>
          <rect x="-64" y="-64" width="128" height="128" />
          <path d="M-32-64V64M0-64V64M32-64V64M-64-32H64M-64 0H64M-64 32H64" opacity="0.5" />
          <circle cx="48" cy="-48" r="14" />
          <circle cx="48" cy="-48" r="7" />
        </g>
        <path d={isoPath([[48, -48, 0], [48, -48, 104]])} />
        <path className={accent} d={`${isoPath([[48, -48, 104], [80, -48, 104], [48, -48, 72]])}Z`} />
        {posts.map(([x, y, height]) => (
          <IsoBlock key={`${x},${y}`} x={x} y={y} size={28} height={height} />
        ))}
        <path {...dashed} d={isoPath([[-48, 48, 12], [-48, -16, 28], [16, -16, 48], [48, -48, 72]])} />
        {posts.map((post) => (
          <circle key={post.join()} r="4" className={solid} transform={pointTransform(post)} />
        ))}
      </g>
    </IllustrationFrame>
  );
}
