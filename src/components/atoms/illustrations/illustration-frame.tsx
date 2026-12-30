/** Shared canvas, centred on 0,0. Strokes follow the text color. */
export function IllustrationFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="-120 -120 240 240"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="relative size-60 fill-none **:[vector-effect:non-scaling-stroke]"
    >
      {children}
    </svg>
  );
}

/** Technical-drawing dashes, for plans, links and hidden edges. */
export const dashed = { strokeDasharray: "8 4 2 4" };

/** Hides the lines behind a shape. */
export const solid = "fill-background";

/** The one detail that turns burgundy when its card is hovered. */
export const accent = "fill-background transition-colors group-hover:fill-primary";
