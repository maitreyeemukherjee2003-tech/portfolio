import { HiddenEdges, IllustrationFrame } from "./illustration-frame";

/** A cube with a sphere resting on its far corner. */
export function CubeIllustration() {
  return (
    <IllustrationFrame>
      <circle cx="120" cy="42" r="32" />
      <path d="M92 58l-54 32v92l82 48 82-48V90l-54-32M38 90l82 48 82-48M120 138v92" />
      <HiddenEdges d="M92 58l28-16 28 16M120 42v96M38 182l82-44 82 44" />
    </IllustrationFrame>
  );
}
