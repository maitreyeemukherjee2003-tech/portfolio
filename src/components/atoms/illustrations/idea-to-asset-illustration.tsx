import { isoPath, wallTransform } from "@/lib/isometric";
import { accent, dashed, IllustrationFrame, solid } from "./illustration-frame";

const card = { x: -44, y: -52, width: 88, height: 104 };

/** Creative direction: one piece going from rough idea, to layout, to finished asset. */
export function IdeaToAssetIllustration() {
  return (
    <IllustrationFrame>
      <g transform={wallTransform(-60)}>
        <rect {...card} {...dashed} />
        <path d="M28-20v20M18-10h20M21-17l14 14M35-17l-14 14" />
      </g>
      <path {...dashed} d={isoPath([[-44, -60, 52], [-44, 60, 52]])} />
      <path {...dashed} d={isoPath([[44, -60, 52], [44, 60, 52]])} />
      <path {...dashed} d={isoPath([[44, -60, -52], [44, 60, -52]])} />
      <g transform={wallTransform(0)}>
        <rect {...card} className={solid} />
        <path d="M-36-44h72v56h-72zM-36-44l72 56M36-44l-72 56M-36 24h72M-36 36h72" />
      </g>
      <g transform={wallTransform(60)}>
        <rect {...card} className={solid} />
        <path d="M-36-44h72v56h-72zM-36 4l24-28 20 24 12-12 16 16M-36 24h72M-36 36h40" />
        <circle cx="18" cy="-28" r="8" className={accent} />
      </g>
    </IllustrationFrame>
  );
}
