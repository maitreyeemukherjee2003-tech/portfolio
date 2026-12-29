import type { LinkItem } from "@/content/types";

/** Numbered page menu, from the hero reference. */
export function MenuList({ items }: { items: LinkItem[] }) {
  return (
    <nav aria-label="Page sections" className="font-sans font-medium text-primary">
      <p aria-hidden>[Menu]</p>
      <ol className="mt-4">
        {items.map((item, index) => (
          <li key={item.href}>
            <a href={item.href} className="flex underline-offset-4 hover:underline">
              <span aria-hidden className="w-16">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
