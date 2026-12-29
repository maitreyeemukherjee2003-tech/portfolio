const corners = ["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"];

/** Drafting-style plus signs in each corner of a positioned parent. */
export function CornerMarks() {
  return corners.map((position) => (
    <svg
      key={position}
      aria-hidden
      viewBox="0 0 16 16"
      className={`absolute size-4 stroke-muted-foreground ${position}`}
    >
      <path d="M8 1v14M1 8h14" />
    </svg>
  ));
}
