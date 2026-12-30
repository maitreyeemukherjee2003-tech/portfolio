import type { IllustrationName } from "@/content/types";
import { ContentRoadmapIllustration } from "./content-roadmap-illustration";
import { FilmToPhoneIllustration } from "./film-to-phone-illustration";
import { IdeaToAssetIllustration } from "./idea-to-asset-illustration";

export const illustrations: Record<IllustrationName, React.ComponentType> = {
  contentRoadmap: ContentRoadmapIllustration,
  ideaToAsset: IdeaToAssetIllustration,
  filmToPhone: FilmToPhoneIllustration,
};
