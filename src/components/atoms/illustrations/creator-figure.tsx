import { pointTransform } from "@/lib/isometric";
import { solid } from "./illustration-frame";
import { IsoBlock } from "./iso-block";

type CreatorFigureProps = { x: number; y: number };

/** A simple person standing on their own tile. */
export function CreatorFigure({ x, y }: CreatorFigureProps) {
  return (
    <g>
      <IsoBlock x={x} y={y} size={40} height={6} />
      <g className={solid} transform={pointTransform([x, y, 6])}>
        <path d="M-12 0a12 7 0 0 0 24 0v-6a12 12 0 0 0-24 0z" />
        <circle cy="-26" r="8" />
      </g>
    </g>
  );
}
