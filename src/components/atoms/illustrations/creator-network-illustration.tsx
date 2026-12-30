import { isoPath, wallTransform } from "@/lib/isometric";
import { CreatorFigure } from "./creator-figure";
import { accent, dashed, IllustrationFrame, solid } from "./illustration-frame";
import { IsoBlock } from "./iso-block";

/** NUV: creators linked to one shared platform with work on display. */
export function CreatorNetworkIllustration() {
  return (
    <IllustrationFrame>
      <g transform="translate(0 12)">
        <path {...dashed} d={isoPath([[-88, 0, 0], [0, -88, 0], [88, 0, 0], [0, 88, 0], [-88, 0, 0]])} />
        <path d={isoPath([[-88, 0, 0], [88, 0, 0]])} />
        <path d={isoPath([[0, -88, 0], [0, 88, 0]])} />
        <CreatorFigure x={-88} y={0} />
        <CreatorFigure x={0} y={-88} />
        <IsoBlock x={0} y={0} size={72} height={12} />
        <g transform={wallTransform(0)}>
          <rect x="-26" y="-64" width="52" height="52" className={solid} />
          <path d="M-20-24l14-18 12 14 6-6 8 10" />
          <circle cx="10" cy="-50" r="6" className={accent} />
        </g>
        <CreatorFigure x={88} y={0} />
        <CreatorFigure x={0} y={88} />
      </g>
    </IllustrationFrame>
  );
}
