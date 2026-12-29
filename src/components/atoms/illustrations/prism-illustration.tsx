import { HiddenEdges, IllustrationFrame } from "./illustration-frame";

/** A cylinder passing through a flat slab. */
export function PrismIllustration() {
  return (
    <IllustrationFrame>
      <ellipse cx="120" cy="26" rx="28" ry="16" />
      <path d="M92 26v54M148 26v54M92 176v38a28 16 0 0 0 56 0v-38" />
      <path d="M120 50l96 58v36l-96 58-96-58v-36zM24 108l96 58 96-58M120 166v36" />
      <HiddenEdges d="M92 80v96M148 80v96M120 50v36M24 144l96-58 96 58" />
    </IllustrationFrame>
  );
}
