import type { LinkItem } from "@/content/types";
import { cn } from "@/lib/utils";

type SocialLinksProps = { links: LinkItem[]; vertical?: boolean };

export function SocialLinks({ links, vertical = false }: SocialLinksProps) {
  return (
    <ul className={cn("flex gap-6 font-sans font-medium", vertical && "[writing-mode:vertical-rl]")}>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className="underline-offset-4 hover:underline">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
