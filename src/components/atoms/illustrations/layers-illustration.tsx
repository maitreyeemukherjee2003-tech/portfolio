import { HiddenEdges, IllustrationFrame } from "./illustration-frame";

/** Two stacked slabs. */
export function LayersIllustration() {
  return (
    <IllustrationFrame>
      <path d="M120 8l98 60v36l-98 58-98-58V68zM22 68l98 58 98-58M120 126v36" />
      <path d="M48 120l-26 16v36l98 60 98-60v-36l-26-16M22 136l98 60 98-60M120 196v36" />
      <HiddenEdges d="M120 8v36M22 104l98-60 98 60M22 172l98-60 98 60" />
    </IllustrationFrame>
  );
}
