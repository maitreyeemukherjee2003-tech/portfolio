import type { IllustrationName } from "@/content/types";
import { CubeIllustration } from "./cube-illustration";
import { LayersIllustration } from "./layers-illustration";
import { OrbitIllustration } from "./orbit-illustration";
import { PrismIllustration } from "./prism-illustration";

export const illustrations: Record<IllustrationName, React.ComponentType> = {
  prism: PrismIllustration,
  cube: CubeIllustration,
  orbit: OrbitIllustration,
  layers: LayersIllustration,
};
