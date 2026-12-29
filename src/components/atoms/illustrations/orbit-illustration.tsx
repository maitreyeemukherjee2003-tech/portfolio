import { HiddenEdges, IllustrationFrame } from "./illustration-frame";

/** A hexagonal core inside a circle. */
export function OrbitIllustration() {
  return (
    <IllustrationFrame>
      <circle cx="120" cy="120" r="112" />
      <path d="M120 8v42M23 176l36-21M217 176l-36-21" />
      <HiddenEdges d="M120 50l61 35v70l-61 35-61-35V85zM120 50v140M59 85l122 70M181 85L59 155" />
    </IllustrationFrame>
  );
}
