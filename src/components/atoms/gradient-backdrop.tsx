/** Soft pink glow behind the top of every page, fading into the cream background. */
export function GradientBackdrop() {
  return (
    <div
      aria-hidden
      className="gradient-glow absolute inset-x-0 top-0 -z-10 h-240 mask-b-from-50% mask-b-to-100%"
    />
  );
}
