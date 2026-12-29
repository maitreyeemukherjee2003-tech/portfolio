import { SmartLink } from "@/components/atoms/smart-link";
import type { LinkItem } from "@/content/types";

/** Horizontal list of text links. */
export function LinkRow({ links }: { links: LinkItem[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 font-sans font-medium">
      {links.map((link) => (
        <li key={link.href}>
          <SmartLink href={link.href} className="underline-offset-4 hover:underline">
            {link.label}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
