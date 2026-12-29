import type { LinkItem } from "@/content/types";

/** Links turned on their side, from the hero reference. */
export function VerticalLinks({ links }: { links: LinkItem[] }) {
  return (
    <ul className="flex gap-6 font-sans font-medium text-primary [writing-mode:vertical-rl]">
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
