/** Shared canvas for line illustrations. Strokes follow the text color. */
export function IllustrationFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 240"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      className="size-60"
    >
      {children}
    </svg>
  );
}

/** Edges hidden behind a shape. */
export function HiddenEdges({ d }: { d: string }) {
  return <path d={d} strokeDasharray="8 3 2 3" opacity="0.7" />;
}
