/** Circle with a centre dot, from the hero reference. */
export function TargetIcon() {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className="size-16 shrink-0 text-primary">
      <circle cx="32" cy="32" r="31" fill="none" stroke="currentColor" />
      <circle cx="32" cy="32" r="4" fill="currentColor" />
    </svg>
  );
}
