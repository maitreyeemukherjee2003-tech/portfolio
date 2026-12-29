import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SmartLink } from "@/components/atoms/smart-link";
import { Button } from "@/components/ui/button";
import type { LinkItem } from "@/content/types";

type ActionButtonProps = { action: LinkItem; variant?: React.ComponentProps<typeof Button>["variant"] };

/** Link styled as a button. The arrow points up and out when it leaves the site. */
export function ActionButton({ action, variant }: ActionButtonProps) {
  const Arrow = action.href.startsWith("http") ? ArrowUpRight : ArrowRight;

  return (
    <Button asChild variant={variant} size="lg">
      <SmartLink href={action.href}>
        {action.label}
        <Arrow aria-hidden />
      </SmartLink>
    </Button>
  );
}
