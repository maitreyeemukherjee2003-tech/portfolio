import { hero } from "@/content/home";
import { ActionButton } from "./action-button";

export function HeroActions() {
  return (
    <div className="flex flex-wrap gap-4">
      <ActionButton action={hero.primaryAction} />
      <ActionButton action={hero.secondaryAction} variant="outline" />
    </div>
  );
}
